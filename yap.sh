set -e
cd /home/claude/oyun/android; BT=$(ls -d ../sdk/bt/*/); J=$(ls ../sdk/pl/*/android.jar); mkdir -p out/c out/d
$BT/aapt2 compile --dir res -o out/res.zip
$BT/aapt2 link -I $J --manifest AndroidManifest.xml -A ../son/cikti3 -o out/a.apk out/res.zip --java out/gen
javac -nowarn -source 8 -target 8 -bootclasspath $J -classpath $J -d out/c $(find src out/gen -name '*.java') 2>&1 | grep -E 'error' || true
$BT/d8 --release --min-api 21 --lib $J --output out/d $(find out/c -name '*.class')
(cd out/d && zip -q ../a.apk classes.dex)
$BT/zipalign -f 4 out/a.apk out/b.apk
[ -f ../deneme.keystore ] || keytool -genkeypair -keystore ../deneme.keystore -storepass android -keypass android -alias d -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Deneme" 2>/dev/null
$BT/apksigner sign --ks ../deneme.keystore --ks-pass pass:android --out ../Kapiyi-Kir.apk out/b.apk
$BT/apksigner verify --verbose ../Kapiyi-Kir.apk | head -5
$BT/aapt2 dump badging ../Kapiyi-Kir.apk | grep -E 'package|launchable|sdkV|targetSdk|application-label:'
unzip -l ../Kapiyi-Kir.apk; ls -la ../Kapiyi-Kir.apk
