const dns = require('dns');

console.log("🕵️  Scanning for the Hidden Direct Link...");

// This is the address from your link that we need to unlock
const shortcut = '_mongodb._tcp.cluster0.yba5k65.mongodb.net';

dns.resolveSrv(shortcut, (err, addresses) => {
    if (err) {
        console.error("❌ Failed to scan. Error:", err.code);
        console.log("👉 Tip: Make sure you are connected to Mobile Hotspot!");
        return;
    }

    // This builds the Long Link automatically using the addresses we found
    const serverList = addresses.map(a => `${a.name}:${a.port}`).join(',');
    const longLink = `mongodb://admin:password123@${serverList}/safesteps?ssl=true&authSource=admin`;

    console.log("\n✅ FOUND IT! Here is your working link:");
    console.log("---------------------------------------------------");
    console.log(longLink);
    console.log("---------------------------------------------------");
});