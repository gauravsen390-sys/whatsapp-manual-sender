import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const ANDROID_MAIN = path.join(ROOT, 'android-app', 'app', 'src', 'main');
const ANDROID_JAR = process.env.ANDROID_JAR || path.join(os.homedir(), '.android-sdk', 'android-33.jar');
const KEYSTORE_PATH = path.join(ROOT, 'android-app', 'release.keystore');
const OUT_APK = path.join(ROOT, 'WhatsAppManualSender.apk');

if (!fs.existsSync(ANDROID_JAR)) {
  throw new Error(`Android SDK jar not found at ${ANDROID_JAR}`);
}

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, { stdio: 'inherit', ...opts });
}

function collectFiles(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

const tmpBase = process.env.TMPDIR || os.tmpdir();
const workDir = path.join(tmpBase, 'wa-manual-sender-apk');
fs.rmSync(workDir, { recursive: true, force: true });

const resZipDir = path.join(workDir, 'compiled-res');
const genDir = path.join(workDir, 'gen');
const objDir = path.join(workDir, 'obj');
const dexDir = path.join(workDir, 'dex');
const assetsDir = path.join(workDir, 'assets');

[resZipDir, genDir, objDir, dexDir, assetsDir].forEach((d) => fs.mkdirSync(d, { recursive: true }));

console.log('Step 1/6: Copying web assets...');
fs.copyFileSync(path.join(ROOT, 'src', 'renderer', 'styles.css'), path.join(assetsDir, 'styles.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'renderer', 'app.js'), path.join(assetsDir, 'app.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'renderer', 'icon.png'), path.join(assetsDir, 'icon.png'));
fs.copyFileSync(path.join(ROOT, 'src', 'core', 'logic.js'), path.join(assetsDir, 'logic.js'));
const indexHtml = fs.readFileSync(path.join(ROOT, 'src', 'renderer', 'index.html'), 'utf8')
  .replace('../core/logic.js', 'logic.js');
fs.writeFileSync(path.join(assetsDir, 'index.html'), indexHtml, 'utf8');

console.log('Step 2/6: Ensuring release signing keystore...');
if (!fs.existsSync(KEYSTORE_PATH)) {
  run('keytool', [
    '-genkeypair',
    '-v',
    '-keystore', KEYSTORE_PATH,
    '-alias', 'wamansender',
    '-keyalg', 'RSA',
    '-keysize', '2048',
    '-validity', '10000',
    '-storepass', 'wamansender123',
    '-keypass', 'wamansender123',
    '-dname', 'CN=Priyanshu Digital Services, OU=Apps, O=Priyanshu Digital Services, L=India, ST=IN, C=IN'
  ]);
}

console.log('Step 3/6: Compiling Android resources & linking APK...');
const resZip = path.join(resZipDir, 'resources.zip');
run('aapt2', ['compile', '--dir', path.join(ANDROID_MAIN, 'res'), '-o', resZip]);

const unsignedApk = path.join(workDir, 'unsigned.apk');
run('aapt2', [
  'link',
  '-I', ANDROID_JAR,
  '--manifest', path.join(ANDROID_MAIN, 'AndroidManifest.xml'),
  '-A', assetsDir,
  '--java', genDir,
  '-o', unsignedApk,
  resZip,
  '--auto-add-overlay'
]);

console.log('Step 4/6: Compiling Java sources & generating classes.dex...');
const javaFiles = [
  ...collectFiles(path.join(ANDROID_MAIN, 'java'), '.java'),
  ...collectFiles(genDir, '.java')
];
run('javac', ['--release', '11', '-cp', ANDROID_JAR, '-d', objDir, ...javaFiles]);

const classFiles = collectFiles(objDir, '.class');
run('d8', ['--min-api', '24', '--lib', ANDROID_JAR, '--output', dexDir, ...classFiles]);

console.log('Step 5/6: Packaging classes.dex & aligning APK...');
const dexFile = path.join(dexDir, 'classes.dex');
run('python3', [
  '-c',
  `import zipfile, sys
with zipfile.ZipFile(sys.argv[1], 'a', zipfile.ZIP_DEFLATED) as z:
    z.write(sys.argv[2], 'classes.dex')`,
  unsignedApk,
  dexFile
]);

const alignedApk = path.join(workDir, 'aligned.apk');
run('zipalign', ['-f', '-p', '4', unsignedApk, alignedApk]);

console.log('Step 6/6: Signing & verifying WhatsAppManualSender.apk...');
run('apksigner', [
  'sign',
  '--ks', KEYSTORE_PATH,
  '--ks-key-alias', 'wamansender',
  '--ks-pass', 'pass:wamansender123',
  '--key-pass', 'pass:wamansender123',
  '--out', OUT_APK,
  alignedApk
]);

run('apksigner', ['verify', '--verbose', OUT_APK]);

const sizeKb = (fs.statSync(OUT_APK).size / 1024).toFixed(1);
console.log(`\nAPK ready: ${OUT_APK} (${sizeKb} KB)`);
