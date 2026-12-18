global.chalk = require("chalk")
global.fs = require("fs")

global.ownername = "Itzky Projects"
global.owner = "6289604363344"
global.botname = "ᴇʟxʏᴢ"
global.botNumber = '6285974563066'
global.gambar = './system/kitagawa.jpg'
global.author = '© Itzky Projects'
global.packname = 'Created By'
global.elxyz = 'SayangVarella'
global.codeqr = ''
global.merchant = ''
global.keyorkut = ''
global.pinorkut = ''
global.pworkut = ''
global.domain = 'https://itzky.us.kg'
global.apikey = 'ptla_6u1VexSdsI1YU173JF5IlnOYAIY2UNm3DrhUJAhTs7T'
/// telegram 
global.teleToken = '7228084523:AAGg5fYhMzvcZ0cgvOnHD8ehyPZC1Rl9btw'
global.teleId = '6763246410'
global.mess = {
    wait: 'Loading...',
    succes: 'Sip, Berhasil',
    admin: 'Gagal, Khusus Admin Group',
    botAdmin: 'Gagal, Bot Belum Admin',
    owner: 'Gagal, Khusus Developer',
    group: 'Gagal, Fitur Untuk Grup',
    private: 'Gagal, Fitur Untuk Chat Pribadi',
    bot: 'Gagal, Bot Number User Special Features!!!',
    error: 'Eror...',    
    text: 'Gagal, Text Nya Mana?',
}


let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(chalk.redBright(`Update'${__filename}'`))
	delete require.cache[file]
	require(file)
})
