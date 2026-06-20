module.exports.config = {
    name: "menutaixiu",
    version: "1.0.0",
    hasPermssion: 0,
    credits: "TDF-2803",
    description: "Menu chuyên dụng cho game Tài Xỉu và check số dư",
    commandCategory: "Game",
    usages: "",
    cooldowns: 5,
};

module.exports.run = async function({ api, event, Currencies, Users }) {
    const { threadID, messageID, senderID } = event;
    const prefix = (global.data.threadData.get(threadID) || {}).PREFIX || global.config.PREFIX || "/";

    try {
        // Lấy tên người dùng và số dư
        let name = await Users.getNameUser(senderID);
        let userData = await Currencies.getData(senderID);
        let money = userData && userData.money ? userData.money : 0;

        let msg = `=== 🎲 MENU TÀI XỈU & KINH TẾ 🎲 ===\n`;
        msg += `👤 Người chơi: ${name}\n`;
        msg += `💰 Số dư hiện tại: ${money.toLocaleString('en-US')} $\n`;
        msg += `────────────────────\n`;
        msg += `📋 CÁC LỆNH LIÊN QUAN:\n`;
        msg += `1. ${prefix}taixiu [tài/xỉu] [số tiền|allin] » Chơi tài xỉu\n`;
        msg += `2. ${prefix}bauucua [bầu/cua/tôm/cá/gà/nai] [số tiền] » Chơi Bầu Cua\n`;
        msg += `3. ${prefix}lo [số] [tiền] » Chơi đánh lô\n`;
        msg += `4. ${prefix}money [@tag/reply] » Xem số dư của bạn hoặc người khác\n`;
        msg += `5. ${prefix}setmoney [@tag/reply] [số tiền] » Nạp/Sửa tiền (Chỉ Admin)\n`;
        msg += `6. ${prefix}pay [@tag/reply] [số tiền] » Chuyển tiền cho người khác\n`;
        msg += `7. ${prefix}bank » Gửi/Rút tiền ngân hàng sinh lời\n`;
        msg += `8. ${prefix}work » Đi làm kiếm thêm tiền\n`;
        msg += `9. ${prefix}daily » Nhận quà điểm danh hằng ngày\n`;
        msg += `────────────────────\n`;
        msg += `💡 Chúc bạn chơi game vui vẻ và may mắn!`;

        return api.sendMessage(msg, threadID, messageID);
    } catch (e) {
        console.error(e);
        return api.sendMessage("Đã xảy ra lỗi khi lấy thông tin số dư của bạn!", threadID, messageID);
    }
};
