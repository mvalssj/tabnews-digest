const axios = require('axios');

async function getDigest() {
    try {
        const response = await axios.get('https://www.tabnews.com.br/api/v1/contents?page=1&per_page=10&strategy=relevant');
        const contents = response.data;
        
        // Seleciona os 3 mais relevantes (maiores tabcoins)
        const top3 = contents
            .sort((a, b) => b.tabcoins - a.tabcoins)
            .slice(0, 3);

        console.log("🛰️ **Verônica TabNews Digest**");
        console.log("Aqui estão os destaques de hoje:");
        console.log("");
        
        top3.forEach((post, index) => {
            console.log(`${index + 1}. **${post.title}**`);
            console.log(`👤 @${post.owner_username} | 🪙 ${post.tabcoins} TabCoins`);
            console.log(`🔗 https://www.tabnews.com.br/${post.owner_username}/${post.slug}`);
            console.log("");
        });
        
    } catch (error) {
        console.log("⚠️ Erro ao obter dados do TabNews:", error.message);
    }
}

getDigest();
