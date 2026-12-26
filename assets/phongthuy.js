(function(){
  "use strict";
  var UP = (document.currentScript && document.currentScript.getAttribute("data-up")) || "";
  var LIENHE = {
    zaloUrl: "https://zalo.me/0904866869",
    hotlineDisplay: "0904 866 869",
    hotlineTel: "tel:0904866869"
  };
  var HIGH_VALUE_DIP = {"khai-truong":1, "thang-chuc":1, "doanh-nghiep":1, "vip":1};
  var HIGH_VALUE_DOITUONG = {"sep":1, "doitac":1};
  function trackEvent(name, params){
    try{
      if(typeof window.gtag === 'function'){ window.gtag('event', name, params || {}); }
      if(typeof window.fbq === 'function'){ window.fbq('trackCustom', name, params || {}); }
      if(window.dataLayer && typeof window.dataLayer.push === 'function'){
        var payload = {event: name};
        for(var k in (params||{})){ payload[k] = params[k]; }
        window.dataLayer.push(payload);
      }
    }catch(e){  }
  }
  var css = [
    "#fs-launcher{position:fixed;right:22px;bottom:104px;width:60px;height:60px;border-radius:50%;",
    "background:linear-gradient(150deg,#e4c766,#b8912f);border:none;box-shadow:0 20px 50px -20px rgba(28,23,18,.5);",
    "cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:36;transition:transform .18s ease;}",
    "#fs-launcher:hover{transform:translateY(-2px) scale(1.03);}",
    "#fs-launcher svg{width:26px;height:26px;}",
    "#fs-launcher .fs-dot{position:absolute;top:4px;right:4px;width:11px;height:11px;border-radius:50%;background:#b5502f;border:2px solid #fff;}",
    "#fs-panel{position:fixed;right:22px;bottom:178px;width:378px;max-width:calc(100vw - 32px);height:min(600px,calc(100vh - 140px));",
    "background:#1c1712;color:#f6f0e2;border-radius:18px;box-shadow:0 20px 50px -20px rgba(0,0,0,.5);display:none;flex-direction:column;",
    "overflow:hidden;z-index:40;border:1px solid rgba(184,145,47,.28);font-family:'Be Vietnam Pro','Segoe UI',sans-serif;}",
    "#fs-panel.open{display:flex;}",
    "@media (max-height:760px){#fs-panel{bottom:12px;height:calc(100vh - 24px);height:calc(100dvh - 24px);max-height:600px;}}",
    "#fs-head{padding:18px 18px 16px;background:linear-gradient(160deg,#2a2219,#1c1712);border-bottom:1px solid rgba(184,145,47,.28);display:flex;align-items:center;gap:12px;}",
    "#fs-head .fs-badge{width:38px;height:38px;border-radius:50%;background:linear-gradient(150deg,#e4c766,#b8912f);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:700;color:#1c1712;font-size:13px;letter-spacing:.3px;}",
    "#fs-head .fs-title{font-weight:700;font-size:17px;color:#f6f0e2;line-height:1.2;}",
    "#fs-head .fs-sub{font-size:12px;color:#d9b661;margin-top:2px;}",
    "#fs-close{margin-left:auto;background:none;border:none;color:#e9dfc8;cursor:pointer;padding:6px;opacity:.7;}",
    "#fs-close:hover{opacity:1;}",
    "#fs-body{flex:1;overflow-y:auto;padding:16px 16px 8px;display:flex;flex-direction:column;gap:12px;}",
    ".fs-msg{max-width:88%;font-size:14px;}",
    ".fs-msg.fs-bot{align-self:flex-start;}",
    ".fs-msg.fs-user{align-self:flex-end;}",
    ".fs-bubble{padding:11px 14px;border-radius:14px;line-height:1.5;}",
    ".fs-msg.fs-bot .fs-bubble{background:#2a2219;border:1px solid rgba(184,145,47,.28);border-top-left-radius:4px;color:#f6f0e2;}",
    ".fs-msg.fs-user .fs-bubble{background:#8f7226;color:#1c1712;border-top-right-radius:4px;font-weight:500;}",
    ".fs-quick{display:flex;flex-wrap:wrap;gap:7px;margin-top:2px;align-self:flex-start;max-width:100%;}",
    ".fs-chip{background:transparent;border:1px solid #8f7226;color:#d9b661;font-size:12.5px;padding:7px 12px;border-radius:100px;cursor:pointer;font-family:inherit;}",
    ".fs-chip:hover{background:rgba(217,182,97,.12);}",
    ".fs-card{background:#2a2219;border:1px solid rgba(184,145,47,.28);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:12px 14px;flex-shrink:0;}",
        ".fs-card .fs-name{font-size:13.5px;font-weight:600;color:#f6f0e2;line-height:1.45;}",
        ".fs-card a.fs-go{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;color:#1c1712;text-decoration:none;background:linear-gradient(150deg,#e4c766,#b8912f);padding:8px 15px;border-radius:100px;white-space:nowrap;}",
        ".fs-card a.fs-go:hover{filter:brightness(1.06);}",
    ".fs-contact{background:linear-gradient(160deg,#2a2219,#1c1712);border:1px solid #8f7226;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;align-self:flex-start;max-width:100%;}",
    ".fs-contact .fs-contact-title{font-size:12.5px;font-weight:600;color:#f6f0e2;}",
    ".fs-contact .fs-contact-row{display:flex;gap:8px;flex-wrap:wrap;}",
    ".fs-contact a{font-size:12.5px;font-weight:600;text-decoration:none;padding:8px 13px;border-radius:100px;white-space:nowrap;}",
    ".fs-contact a.fs-zalo{background:#0068ff;color:#fff;}",
    ".fs-contact a.fs-hotline{background:transparent;border:1px solid #d9b661;color:#d9b661;}",
    "#fs-inputRow{display:flex;gap:8px;padding:12px 14px 14px;border-top:1px solid rgba(184,145,47,.28);}",
    "#fs-input{flex:1;background:#2a2219;border:1px solid rgba(184,145,47,.28);color:#f6f0e2;border-radius:100px;padding:10px 14px;font-size:13.5px;font-family:inherit;outline:none;}",
    "#fs-input:focus{border-color:#b8912f;}",
    "#fs-send{background:#8f7226;border:none;color:#1c1712;width:38px;height:38px;border-radius:50%;flex-shrink:0;cursor:pointer;display:flex;align-items:center;justify-content:center;}",
    ".fs-foot{border-top:1px solid rgba(184,145,47,.28);padding:10px 14px;font-size:11px;color:#b8ac93;text-align:center;}",
    "#fs-body::-webkit-scrollbar{width:6px;} #fs-body::-webkit-scrollbar-thumb{background:rgba(184,145,47,.28);border-radius:4px;}"
  ].join("");
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);
  var html = ''
    + '<button id="fs-launcher" aria-label="Mở trợ lý phong thủy">'
    + '<span class="fs-dot"></span>'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="#1c1712" stroke-width="1.8"><path d="M12 2 L14 8 L20 9 L15.5 13 L17 20 L12 16.5 L7 20 L8.5 13 L4 9 L10 8 Z"/></svg>'
    + '</button>'
    + '<div id="fs-panel">'
    + '  <div id="fs-head">'
    + '    <div class="fs-badge">VT</div>'
    + '    <div><div class="fs-title">Trợ lý Phong thủy</div><div class="fs-sub">Quà tặng dát vàng · VT Gold</div></div>'
    + '    <button id="fs-close" aria-label="Đóng"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6 L18 18 M18 6 L6 18"/></svg></button>'
    + '  </div>'
    + '  <div id="fs-body"></div>'
    + '  <div id="fs-inputRow">'
    + '    <input id="fs-input" type="text" placeholder="Gõ: tuổi Mão, mệnh Hỏa, khai trương..." autocomplete="off">'
    + '    <button id="fs-send" aria-label="Gửi"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12 L20 4 L14 20 L11 13 L4 12 Z"/></svg></button>'
    + '  </div>'
    + '  <div class="fs-foot">Gợi ý theo quan niệm văn hóa dân gian, để bạn tham khảo.</div>'
    + '</div>';
  var mount = document.createElement('div');
  mount.id = 'fs-widget-root';
  mount.innerHTML = html;
  document.body.appendChild(mount);
  var TEN = {
    "ca-chep-va-hoa":"Tranh Cá Chép và Hoa", "ca-chep-vuot-vu-mon":"Tranh Cá Chép Vượt Vũ Môn", "phuc-loc-tho":"Tranh Phúc Lộc Thọ",
    "con-giap":"Tượng Con Giáp", "tuong-rong":"Tượng Rồng", "bieu-trung-di-san":"Ấn Rồng và Trống Đồng", "tuong-ngua":"Tượng Ngựa",
    "ngua-ma-dao":"Tranh Ngựa", "linh-vat-cat-tuong":"Tranh Dê, Trâu, Gà, Mèo, Chó", "linh-vat-chieu-tai":"Tượng Tỳ Hưu và Linh Vật",
    "hoa-sen":"Tranh Hoa Sen", "an-hanh-phuc":"Tranh Chữ An, Hạnh Phúc", "chu-tam":"Tranh Chữ Tâm", "chu-tho":"Tranh Chữ Thọ",
    "mot-chu-gui-trao":"Tranh Một Chữ Gửi Trao", "phuc-loc-phat":"Tranh Chữ Phúc, Lộc, Phát", "phat-giao-bo-de":"Tranh Phật, Bồ Tát, Bồ Đề",
    "tung-hac":"Tranh Tùng Hạc", "thuyen-buom":"Tranh Thuyền Buồm", "tuong-ca":"Tượng Cá Chép, Cá Rồng", "tinh-than":"Tranh Cưới và Gia Đình",
    "doi-chim-sum-vay":"Tranh Đôi Thiên Nga, Họa Mi", "cha-me-tri-an":"Tranh Chữ Cha Mẹ, Tri Ân", "chan-giay-pha-le":"Chặn Giấy Pha Lê",
    "dip-khai-truong":"Quà khai trương", "dip-tan-gia":"Quà tân gia", "dip-thang-chuc":"Quà thăng chức", "dip-mung-tho":"Quà mừng thọ",
    "dip-cuoi-ky-niem":"Quà cưới và kỷ niệm", "dip-tri-an":"Quà tri ân cha mẹ, thầy cô", "qua-doanh-nghiep":"Quà doanh nghiệp",
    "qua-tet-2027":"Quà Tết 2027", "index":"Các nhóm tác phẩm"
  };
  var ZODIAC = {
    "ty":   {label:"Tý (Chuột)", hanh:"Thủy", advice:"Chuột gợi sự nhanh nhạy, chắt chiu. Cá chép bên hoa sen gợi sự mềm mại và bền lòng.",
      items:["con-giap","ca-chep-va-hoa"]},
    "suu":  {label:"Sửu (Trâu)", hanh:"Thổ", advice:"Con trâu là hình ảnh của sự cần mẫn. Một bức tranh hay một pho tượng là đủ để nói lời trân trọng.",
      items:["con-giap","linh-vat-cat-tuong"]},
    "dan":  {label:"Dần (Hổ)", hanh:"Mộc", advice:"Hổ tượng trưng cho bản lĩnh và uy nghiêm. Món quà này hợp đặt nơi làm việc, ở vị trí vững chãi, không đối diện thẳng lối đi.",
      items:["con-giap"]},
    "mao":  {label:"Mão (Mèo)", hanh:"Mộc", advice:"Tuổi Mão thường được gắn với sự nhẹ nhàng, tinh tế. Hoa sen hay chữ An là lời chúc bình yên.",
      items:["linh-vat-cat-tuong","an-hanh-phuc"]},
    "thin": {label:"Thìn (Rồng)", hanh:"Thổ", advice:"Rồng là biểu tượng của sự cao quý và vững vàng. Một pho tượng Rồng hay Ấn Rồng là cách bày tỏ lòng kính trọng với người nhận.",
      items:["tuong-rong","bieu-trung-di-san"]},
    "ty2":  {label:"Tỵ (Rắn)", hanh:"Hỏa", advice:"Tuổi Tỵ thường được gắn với sự sâu sắc, chín chắn. Một chữ thư pháp được chọn riêng sẽ nói đúng điều bạn muốn gửi.",
      items:["con-giap","mot-chu-gui-trao"]},
    "ngo":  {label:"Ngọ (Ngựa)", hanh:"Hỏa", advice:"Ngựa tượng trưng cho ý chí và những chặng đường dài. Đây là lời chúc đẹp cho người đang bắt đầu một hành trình mới.",
      items:["tuong-ngua","ngua-ma-dao"]},
    "mui":  {label:"Mùi (Dê)", hanh:"Thổ", advice:"Dê là hình ảnh của sự hiền hòa, sum vầy. Món quà này hợp dịp tân gia hoặc mừng thọ.",
      items:["con-giap","linh-vat-cat-tuong"]},
    "than": {label:"Thân (Khỉ)", hanh:"Kim", advice:"Tuổi Thân thường được gắn với sự lanh lợi, hoạt bát. Bạn có thể chọn theo con giáp, hoặc theo dịp tặng.",
      items:["con-giap"]},
    "dau":  {label:"Dậu (Gà)", hanh:"Kim", advice:"Gà gợi sự đúng giờ, chăm chỉ và một ngày mới. Tranh gà bên trúc là món quà thanh nhã cho dịp Tết hay tân gia.",
      items:["con-giap","linh-vat-cat-tuong"]},
    "tuat": {label:"Tuất (Chó)", hanh:"Thổ", advice:"Chó là hình ảnh của lòng trung thành. Món quà này nói lời gắn bó lâu dài.",
      items:["con-giap","linh-vat-cat-tuong"]},
    "hoi":  {label:"Hợi (Lợn)", hanh:"Thủy", advice:"Tuổi Hợi thường được gắn với sự đủ đầy, an nhiên. Thuyền buồm là lời chúc đi xa bình yên.",
      items:["con-giap","thuyen-buom"]}
  };
  var MENH = {
    "kim": {label:"Kim", color:"trắng, vàng ánh kim, ghi bạc", hop:"Thổ sinh Kim, Kim hợp Kim", ky:"Hỏa khắc Kim", advice:"Vàng thuộc hành Kim, nên quà dát vàng rất tương hợp. Bạn có thể chọn mẫu có nhiều sắc vàng, ánh trầm.",
      items:["con-giap","thuyen-buom"]},
    "moc": {label:"Mộc", color:"xanh lá, xanh dương (Thủy sinh Mộc)", hop:"Thủy sinh Mộc, Mộc hợp Mộc", ky:"Kim khắc Mộc", advice:"Theo ngũ hành, Kim khắc Mộc. Vì vậy, nên chọn mẫu có gỗ hoặc sắc xanh làm nền, vàng chỉ làm điểm nhấn.",
      items:["hoa-sen","tung-hac"]},
    "thuy":{label:"Thủy", color:"đen, xanh dương, xám", hop:"Kim sinh Thủy, Thủy hợp Thủy", ky:"Thổ khắc Thủy", advice:"Kim sinh Thủy, nên sắc vàng đi cùng rất thuận. Hình tượng gắn với nước là lựa chọn hài hòa.",
      items:["ca-chep-va-hoa","thuyen-buom"]},
    "hoa": {label:"Hỏa", color:"đỏ, cam, hồng, tím", hop:"Mộc sinh Hỏa, Hỏa hợp Hỏa", ky:"Thủy khắc Hỏa", advice:"Sắc đỏ, cam làm nền giúp mệnh Hỏa thêm ấm. Hình tượng ngựa hay chữ thư pháp đều hợp.",
      items:["ngua-ma-dao","mot-chu-gui-trao"]},
    "tho": {label:"Thổ", color:"vàng đất, nâu, cam đất", hop:"Hỏa sinh Thổ, Thổ hợp Thổ", ky:"Mộc khắc Thổ", advice:"Sắc vàng ấm hòa cùng mệnh Thổ. Những mẫu đế gỗ, dáng vững là lựa chọn yên tâm.",
      items:["phuc-loc-tho","con-giap"]}
  };
  var HUONG = {
    "ma-dao": {label:"Tranh, tượng Mã Đáo Thành Công", advice:"Theo quan niệm dân gian, tranh ngựa hợp phòng khách hoặc phòng làm việc, thường chọn hướng Nam hoặc Đông Nam. Đầu ngựa hướng ra cửa gợi ý nghĩa lên đường. Hướng vào trong gợi ý nghĩa trở về. Nên treo ngang tầm mắt, tránh phòng ngủ, bếp và nhà vệ sinh.",
      items:["ngua-ma-dao","tuong-ngua"]},
    "ca-chep": {label:"Tranh Cá Chép vượt Vũ Môn", advice:"Hợp phòng khách hoặc phòng làm việc, hướng Bắc hoặc Đông. Đầu cá hướng lên, nhắc về sự kiên trì. Tránh treo đối diện bàn thờ hoặc cửa nhà vệ sinh.",
      items:["ca-chep-vuot-vu-mon","ca-chep-va-hoa"]},
    "hoa-sen": {label:"Tranh Hoa Sen", advice:"Hoa sen gợi sự thanh tịnh, hợp nhiều không gian: phòng khách, phòng làm việc, phòng thờ. Nếu treo gần bàn thờ Phật, không đặt cao hơn tượng thờ.",
      items:["hoa-sen","phat-giao-bo-de"]},
    "chu-thu-phap": {label:"Tranh chữ thư pháp (Phúc, Lộc, Thọ, Tâm, An)", advice:"Chữ là lời nhắn, nên treo nơi trang trọng, ngang tầm mắt. Bộ Phúc, Lộc, Thọ hợp treo cùng nhau. Chữ Tâm, chữ An hợp phòng đọc và phòng làm việc.",
      items:["phuc-loc-tho","chu-tam","an-hanh-phuc"]},
    "tuong-linh-vat": {label:"Tượng linh vật (Hổ, Rồng, Dê...)", advice:"Đặt ở phòng khách hoặc phòng làm việc, nơi vững chãi, không đặt trong phòng ngủ. Tượng Hổ không đối diện thẳng cửa chính. Tượng Rồng nên ở vị trí cao, trang trọng.",
      items:["con-giap","tuong-rong"]},
    "thuyen-buom": {label:"Thuyền buồm dát vàng", advice:"Thuyền buồm là hình ảnh của chuyến đi thuận lòng. Thường đặt ở sảnh, quầy lễ tân hoặc phòng làm việc. Nhiều gia đình quay mũi thuyền vào trong, như thuyền về bến.",
      items:["thuyen-buom"]}
  };
  var DIP = {
    "khai-truong": {label:"Khai trương, mở văn phòng", advice:"Một lời mừng cho chặng đường mới. Thuyền buồm, ngựa hay linh vật đặt tại sảnh đều trang trọng. Có thể khắc tên, logo và lời chúc.",
      items:["dip-khai-truong","thuyen-buom"]},
    "tan-gia": {label:"Tân gia", advice:"Lời chúc cho một mái nhà yên ấm. Phúc Lộc Thọ, hoa sen hay cá chép đều là những hình ảnh quen thuộc.",
      items:["dip-tan-gia","phuc-loc-tho"]},
    "thang-chuc": {label:"Thăng chức, kỷ niệm sự nghiệp", advice:"Dấu mốc cho một chặng đường đã đi. Chữ Thành Công, tranh ngựa hay Ấn Rồng đều nói được sự ghi nhận.",
      items:["dip-thang-chuc","bieu-trung-di-san"]},
    "sinh-nhat": {label:"Sinh nhật", advice:"Món quà sẽ riêng hơn khi gắn với tuổi hoặc mệnh người nhận. Bạn có thể chọn mục “Theo tuổi” hoặc “Theo mệnh”.",
      items:["con-giap","index"]},
    "mung-tho": {label:"Mừng thọ ông bà, cha mẹ", advice:"Tùng hạc và chữ Thọ là lời chúc sống lâu, mạnh khỏe. Một món quà để cả nhà cùng nhớ về ngày ấy.",
      items:["dip-mung-tho","tung-hac","chu-tho"]},
    "cuoi": {label:"Cưới hỏi, kỷ niệm ngày cưới", advice:"Lời chúc cho hai người đi cùng nhau thật lâu. Tranh đôi chim, tranh gia đình hay chữ Hạnh Phúc đều hợp.",
      items:["dip-cuoi-ky-niem","doi-chim-sum-vay","tinh-than"]},
    "doanh-nghiep": {label:"Hội nghị khách hàng, đối tác", advice:"Một món quà đồng bộ, khắc tên đơn vị và lời tri ân. Chặn giấy pha lê và tranh chữ gọn gàng, dễ trao tay.",
      items:["qua-doanh-nghiep","chan-giay-pha-le"]},
    "vip": {label:"Khách quý, đối tác nước ngoài", advice:"Nên chọn hình ảnh mang câu chuyện Việt Nam, để người nhận có điều để kể lại. Trống đồng, hoa sen là những gợi ý trang trọng.",
      items:["bieu-trung-di-san","hoa-sen","qua-doanh-nghiep"]}
  };
  var DOITUONG = {
    "vo": {label:"Vợ", advice:"Một lời thương được giữ lại. Hoa sen, đôi chim hay chữ Hạnh Phúc đều dịu dàng.",
      items:["hoa-sen","doi-chim-sum-vay"]},
    "chong": {label:"Chồng", advice:"Lời ghi nhận và đồng hành. Ngựa, thuyền buồm hay một chữ Thành Công đều hợp.",
      items:["tuong-ngua","thuyen-buom","mot-chu-gui-trao"]},
    "cha": {label:"Bố, cha", advice:"Lời biết ơn thường khó nói thành tiếng. Tranh tri ân, chữ Thọ hay tùng hạc sẽ nói giúp.",
      items:["cha-me-tri-an","chu-tho","tung-hac"]},
    "me": {label:"Mẹ", advice:"Một món quà nhẹ nhàng, ấm áp. Hoa sen, chữ An hay tranh tri ân mẹ đều hợp.",
      items:["cha-me-tri-an","hoa-sen","an-hanh-phuc"]},
    "thaycogiao": {label:"Thầy cô giáo", advice:"Lời tri ân nên giản dị và trang nhã. Tranh Ơn Thầy hay chữ Tâm là lựa chọn vừa vặn.",
      items:["dip-tri-an","chu-tam"]},
    "sep": {label:"Cấp trên", advice:"Trân trọng mà không phô trương. Một chữ thư pháp, một bức tranh ngựa hay tượng theo tuổi người nhận.",
      items:["mot-chu-gui-trao","ngua-ma-dao","con-giap"]},
    "doitac": {label:"Đối tác", advice:"Món quà thay lời cảm ơn đã đi cùng nhau. Có thể khắc tên, logo và thông điệp.",
      items:["qua-doanh-nghiep","thuyen-buom"]},
    "banbe": {label:"Bạn bè", advice:"Một lời chúc gọn gàng, chân thành. Một chữ bạn muốn gửi, hay một nhành sen.",
      items:["mot-chu-gui-trao","hoa-sen"]},
    "ongba": {label:"Ông bà", advice:"Lời chúc trường thọ, an khang. Tùng hạc và chữ Thọ là những hình ảnh đã quen từ lâu.",
      items:["tung-hac","chu-tho"]}
  };
  var CAN_NAMES = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
  var CHI_NAMES = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
  var CHI_TO_ZODIAC_KEY = ["ty","suu","dan","mao","thin","ty2","ngo","mui","than","dau","tuat","hoi"];
  var NAP_AM_PAIRS = [
    {ten:"Hải Trung Kim", menh:"kim"}, {ten:"Lư Trung Hỏa", menh:"hoa"}, {ten:"Đại Lâm Mộc", menh:"moc"},
    {ten:"Lộ Bàng Thổ", menh:"tho"}, {ten:"Kiếm Phong Kim", menh:"kim"}, {ten:"Sơn Đầu Hỏa", menh:"hoa"},
    {ten:"Giản Hạ Thủy", menh:"thuy"}, {ten:"Thành Đầu Thổ", menh:"tho"}, {ten:"Bạch Lạp Kim", menh:"kim"},
    {ten:"Dương Liễu Mộc", menh:"moc"}, {ten:"Tuyền Trung Thủy", menh:"thuy"}, {ten:"Ốc Thượng Thổ", menh:"tho"},
    {ten:"Tích Lịch Hỏa", menh:"hoa"}, {ten:"Tùng Bách Mộc", menh:"moc"}, {ten:"Trường Lưu Thủy", menh:"thuy"},
    {ten:"Sa Trung Kim", menh:"kim"}, {ten:"Sơn Hạ Hỏa", menh:"hoa"}, {ten:"Bình Địa Mộc", menh:"moc"},
    {ten:"Bích Thượng Thổ", menh:"tho"}, {ten:"Kim Bạch Kim", menh:"kim"}, {ten:"Phú Đăng Hỏa", menh:"hoa"},
    {ten:"Thiên Hà Thủy", menh:"thuy"}, {ten:"Đại Trạch Thổ", menh:"tho"}, {ten:"Thoa Xuyến Kim", menh:"kim"},
    {ten:"Tang Đố Mộc", menh:"moc"}, {ten:"Đại Khê Thủy", menh:"thuy"}, {ten:"Sa Trung Thổ", menh:"tho"},
    {ten:"Thiên Thượng Hỏa", menh:"hoa"}, {ten:"Thạch Lựu Mộc", menh:"moc"}, {ten:"Đại Hải Thủy", menh:"thuy"}
  ];
  function lookupByYear(year){
    var pos = ((year - 4) % 60 + 60) % 60;
    var canIdx = pos % 10, chiIdx = pos % 12;
    var pair = NAP_AM_PAIRS[Math.floor(pos / 2)];
    return {
      canChi: CAN_NAMES[canIdx] + ' ' + CHI_NAMES[chiIdx],
      zodiacKey: CHI_TO_ZODIAC_KEY[chiIdx],
      menhKey: pair.menh,
      napAmTen: pair.ten
    };
  }
  function answerByYear(year){
    var info = lookupByYear(year);
    var z = ZODIAC[info.zodiacKey], m = MENH[info.menhKey];
    addBot('Sinh năm <b>' + year + '</b> (' + info.canChi + '): tuổi <b>' + z.label + '</b>, mệnh <b>' + m.label + '</b>, nạp âm ' + info.napAmTen + '.<br>' + z.advice + '<br><br>Về mệnh: ' + m.advice + '<br><br>Nếu sinh trước Tết âm lịch, bạn tính theo năm liền trước.');
    addItems(z.items);
    trackEvent('fs_widget_answer', {category:'year', key:String(year), zodiac:info.zodiacKey, menh:info.menhKey});
    afterAnswer();
  }
  var body = document.getElementById('fs-body');
  var panel = document.getElementById('fs-panel');
  var launcher = document.getElementById('fs-launcher');
  var closeBtn = document.getElementById('fs-close');
  var input = document.getElementById('fs-input');
  var sendBtn = document.getElementById('fs-send');
  var opened = false;
  function scrollDown(){ body.scrollTop = body.scrollHeight; }
  function addBot(html){
    var d = document.createElement('div');
    d.className = 'fs-msg fs-bot';
    d.innerHTML = '<div class="fs-bubble">' + html + '</div>';
    body.appendChild(d);
    scrollDown();
  }
  function addUser(text){
    var d = document.createElement('div');
    d.className = 'fs-msg fs-user';
    d.innerHTML = '<div class="fs-bubble"></div>';
    d.firstChild.textContent = text;
    body.appendChild(d);
    scrollDown();
  }
  function addItems(items){
    items.forEach(function(slug){
      var wrap = document.createElement('div');
      wrap.className = 'fs-card';
      wrap.innerHTML = '<div class="fs-name"></div><a class="fs-go">Xem tác phẩm →</a>';
      wrap.querySelector('.fs-name').textContent = TEN[slug];
      var goLink = wrap.querySelector('a.fs-go');
      goLink.href = UP + "nhom-thu/" + slug + ".html";
      goLink.addEventListener('click', function(){ trackEvent('fs_widget_product_click', {product: TEN[slug]}); });
      body.appendChild(wrap);
    });
    scrollDown();
  }
  function addContactCTA(context){
    var wrap = document.createElement('div');
    wrap.className = 'fs-contact';
    wrap.innerHTML = '<div class="fs-contact-title">Với quà cho đối tác hay tập thể, tư vấn viên sẽ cùng bạn chọn mẫu và nội dung khắc.</div>'
      + '<div class="fs-contact-row">'
      + '<a class="fs-zalo" href="' + LIENHE.zaloUrl + '" target="_blank" rel="noopener">Nhắn Zalo</a>'
      + '<a class="fs-hotline" href="' + LIENHE.hotlineTel + '">Gọi ' + LIENHE.hotlineDisplay + '</a>'
      + '</div>';
    wrap.querySelector('.fs-zalo').addEventListener('click', function(){
      trackEvent('fs_widget_contact_click', {channel:'zalo', context: context});
    });
    wrap.querySelector('.fs-hotline').addEventListener('click', function(){
      trackEvent('fs_widget_contact_click', {channel:'hotline', context: context});
    });
    body.appendChild(wrap);
    scrollDown();
  }
  function addQuick(options, handler){
    var wrap = document.createElement('div');
    wrap.className = 'fs-quick';
    options.forEach(function(opt){
      var b = document.createElement('button');
      b.className = 'fs-chip';
      b.textContent = opt.label;
      b.addEventListener('click', function(){
        wrap.remove();
        addUser(opt.label);
        handler(opt.key);
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
    scrollDown();
  }
  function showMainMenu(){
    addBot('Chào bạn. Đây là trợ lý phong thủy của Quà tặng dát vàng by VT Gold. Bạn muốn bắt đầu từ đâu? Bạn cũng có thể gõ năm sinh, ví dụ: sinh năm 1995.');
    addQuick([
      {key:'zodiac', label:'Theo tuổi, con giáp'},
      {key:'menh', label:'Theo mệnh ngũ hành'},
      {key:'huong', label:'Hướng treo, hướng đặt'},
      {key:'dip', label:'Theo dịp tặng quà'},
      {key:'doituong', label:'Theo người nhận quà'}
    ], routeMain);
  }
  function routeMain(key){
    if(key === 'zodiac'){
      addBot('Người nhận tuổi gì?');
      addQuick(Object.keys(ZODIAC).map(function(k){return {key:k, label:ZODIAC[k].label};}), function(k){ answerZodiac(k); });
    } else if(key === 'menh'){
      addBot('Người nhận mệnh gì?');
      addQuick(Object.keys(MENH).map(function(k){return {key:k, label:'Mệnh ' + MENH[k].label};}), function(k){ answerMenh(k); });
    } else if(key === 'huong'){
      addBot('Bạn đang chọn tranh hay tượng nào?');
      addQuick(Object.keys(HUONG).map(function(k){return {key:k, label:HUONG[k].label};}), function(k){ answerHuong(k); });
    } else if(key === 'dip'){
      addBot('Món quà dành cho dịp nào?');
      addQuick(Object.keys(DIP).map(function(k){return {key:k, label:DIP[k].label};}), function(k){ answerDip(k); });
    } else if(key === 'doituong'){
      addBot('Món quà dành cho ai?');
      addQuick(Object.keys(DOITUONG).map(function(k){return {key:k, label:DOITUONG[k].label};}), function(k){ answerDoiTuong(k); });
    }
  }
  function afterAnswer(){
    setTimeout(function(){
      addBot('Bạn muốn hỏi thêm điều gì?');
      addQuick([{key:'menu', label:'Về mục chính'}], function(){ showMainMenu(); });
    }, 350);
  }
  function answerZodiac(k){
    var z = ZODIAC[k];
    addBot('<b>' + z.label + '</b>, con giáp thuộc hành <b>' + z.hanh + '</b>.<br>' + z.advice + '<br><br>Mệnh của mỗi người tùy theo năm sinh. Bạn gõ năm sinh để xem đúng mệnh.');
    addItems(z.items);
    trackEvent('fs_widget_answer', {category:'zodiac', key:k});
    afterAnswer();
  }
  function answerMenh(k){
    var m = MENH[k];
          addBot('<b>Mệnh ' + m.label + '</b> : hợp màu ' + m.color + '.<br>Ngũ hành tương sinh: ' + m.hop + ' &nbsp;|&nbsp; Tương khắc: ' + m.ky + '.<br>' + m.advice);
          addItems(m.items);
    trackEvent('fs_widget_answer', {category:'menh', key:k});
    afterAnswer();
  }
  function answerHuong(k){
    var h = HUONG[k];
    addBot('<b>' + h.label + '</b><br>' + h.advice);
    addItems(h.items);
    trackEvent('fs_widget_answer', {category:'huong', key:k});
    afterAnswer();
  }
  function answerDip(k){
    var d = DIP[k];
    addBot('<b>' + d.label + '</b><br>' + d.advice);
    addItems(d.items);
    trackEvent('fs_widget_answer', {category:'dip', key:k});
    if(HIGH_VALUE_DIP[k]){ addContactCTA('dip:' + k); }
    afterAnswer();
  }
  function answerDoiTuong(k){
    var r = DOITUONG[k];
    addBot('Quà tặng <b>' + r.label + '</b><br>' + r.advice);
    addItems(r.items);
    trackEvent('fs_widget_answer', {category:'doituong', key:k});
    if(HIGH_VALUE_DOITUONG[k]){ addContactCTA('doituong:' + k); }
    afterAnswer();
  }
  function answerTacPham(ten, items){
    addBot('Bạn đang tìm <b>' + ten + '</b>. Mời bạn xem tác phẩm.');
    addItems(items);
    trackEvent('fs_widget_answer', {category:'tacpham', key:items[0]});
    afterAnswer();
  }
  var ZODIAC_DAU = {"tý":"ty","tí":"ty","chuột":"ty","sửu":"suu","trâu":"suu","dần":"dan","hổ":"dan","cọp":"dan",
    "mão":"mao","mẹo":"mao","mèo":"mao","thìn":"thin","rồng":"thin","tỵ":"ty2","tị":"ty2","rắn":"ty2","ngọ":"ngo","ngựa":"ngo",
    "mùi":"mui","dê":"mui","thân":"than","khỉ":"than","dậu":"dau","gà":"dau","tuất":"tuat","chó":"tuat","hợi":"hoi","lợn":"hoi","heo":"hoi"};
  var ZODIAC_KHONG_DAU = {"chuot":"ty","suu":"suu","trau":"suu","dan":"dan","ho":"dan","mao":"mao","meo":"mao",
    "thin":"thin","rong":"thin","ran":"ty2","ngo":"ngo","ngua":"ngo","mui":"mui","de":"mui","than":"than","khi":"than",
    "dau":"dau","ga":"dau","tuat":"tuat","cho":"tuat","hoi":"hoi","lon":"hoi","heo":"hoi"};
  var NGUOI_DAU = {"vợ":"vo","chồng":"chong","bố":"cha","cha":"cha","mẹ":"me","má":"me","sếp":"sep"};
  var NGUOI_KHONG_DAU = {"vo":"vo","chong":"chong","bo":"cha","cha":"cha","me":"me","ma":"me","sep":"sep"};
  var MENH_WORDS = {"kim":"kim","moc":"moc","thuy":"thuy","hoa":"hoa","tho":"tho"};
  function normalize(s){ return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d'); }
  function tokenize(s){ return normalize(s).replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(Boolean); }
  function hasToken(tokens, word){ return tokens.indexOf(word) !== -1; }
  function tuCoDau(s){ return s.toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  function coDau(s){ return normalize(s) !== s.toLowerCase().normalize('NFD'); }
  function timConGiap(raw){
    var t = tuCoDau(raw), dau = coDau(raw), bang = dau ? ZODIAC_DAU : ZODIAC_KHONG_DAU;
    var hoiTuoi = false;
    for(var i = 0; i < t.length; i++){
      var moc = dau ? (t[i] === 'tuổi' || t[i] === 'giáp' || t[i] === 'tinh') : (t[i] === 'tuoi' || t[i] === 'giap' || t[i] === 'tinh');
      if(!moc) continue;
      hoiTuoi = true;
      var j = i + 1;
      if(t[j] === 'con') j++;
      if(!dau && (t[j] === 'ty' || t[j] === 'ti')) return 'ty?';
      if(bang[t[j]]) return bang[t[j]];
    }
    if(hoiTuoi && dau){
      for(var k = 0; k < t.length; k++){ if(t[k] !== 'thân' && ZODIAC_DAU[t[k]]) return ZODIAC_DAU[t[k]]; }
    }
    return null;
  }
  function timNguoiNhan(raw){
    var t = tuCoDau(raw), dau = coDau(raw);
    for(var i = 0; i < t.length; i++){
      if(dau){ if(NGUOI_DAU[t[i]]) return NGUOI_DAU[t[i]]; continue; }
      if(!NGUOI_KHONG_DAU[t[i]]) continue;
      if(t[i] === 'sep' || t[i] === 'chong') return NGUOI_KHONG_DAU[t[i]];
      var truoc = t[i-1], sau = t[i+1] || '';
      if((truoc === 'tang' || truoc === 'cho') && !/^(tranh|tuong|qua|anh|dao)$/.test(sau)) return NGUOI_KHONG_DAU[t[i]];
    }
    return null;
  }
  function laNamSinh(raw){
    var t = tuCoDau(raw), dau = coDau(raw), n = normalize(raw);
    if(/\bsinh\b(?! nhat)|\bsn\b|\btuoi\b|\bmenh\b/.test(n)) return true;
    if(t.indexOf(dau ? 'hợp' : 'hop') !== -1) return true;
    return n.replace(/\d+|[^a-z]+/g, ' ').replace(/\b(nam|nu)\b/g, '').trim() === '';
  }
  function handleFreeText(raw){
    var norm = normalize(raw);
    var tokens = tokenize(raw);
    var yearMatch = raw.match(/\b(18|19|20)\d{2}\b/);
    if(yearMatch){
      var year = parseInt(yearMatch[0], 10);
      if(year >= 1930 && year <= 2027 && laNamSinh(raw)){ answerByYear(year); return; }
    }
    var td = tuCoDau(raw), dau = coDau(raw);
    if(td.indexOf(dau ? 'tết' : 'tet') !== -1){ answerTacPham('Quà Tết 2027', ['qua-tet-2027']); return; }
    if(norm.indexOf('khai truong') !== -1){ answerDip('khai-truong'); return; }
    if(norm.indexOf('tan gia') !== -1){ answerDip('tan-gia'); return; }
    if(norm.indexOf('thang chuc') !== -1 || norm.indexOf('len chuc') !== -1){ answerDip('thang-chuc'); return; }
    if(norm.indexOf('sinh nhat') !== -1){ answerDip('sinh-nhat'); return; }
    if(norm.indexOf('mung tho') !== -1 || norm.indexOf('len lao') !== -1){ answerDip('mung-tho'); return; }
    if(dau ? td.indexOf('cưới') !== -1 : /\b(dam|qua|mung|ngay|niem|tang) cuoi\b(?! (nam|thang|tuan))/.test(norm)){ answerDip('cuoi'); return; }
    if(norm.indexOf('hoi nghi') !== -1 || norm.indexOf('doanh nghiep') !== -1){ answerDip('doanh-nghiep'); return; }
    if(norm.indexOf('khach vip') !== -1 || norm.indexOf(' vip') !== -1 || norm.indexOf('nuoc ngoai') !== -1){ answerDip('vip'); return; }
    var hoiHuong = dau ? (td.indexOf('hướng') !== -1 || td.indexOf('treo') !== -1)
      : /\btreo\b|\bhuong (nao|gi|dat|nha|dong|tay|nam|bac|tranh|tuong|thuyen)\b|\b(theo|quay|chon|xem) huong\b/.test(norm);
    if(hoiHuong){
      if(norm.indexOf('ma dao') !== -1 || norm.indexOf('ngua') !== -1){ answerHuong('ma-dao'); return; }
      if(norm.indexOf('ca chep') !== -1){ answerHuong('ca-chep'); return; }
      if(norm.indexOf('hoa sen') !== -1){ answerHuong('hoa-sen'); return; }
      if(norm.indexOf('thu phap') !== -1 || (hasToken(tokens,'chu') && norm.indexOf('huong') !== -1)){ answerHuong('chu-thu-phap'); return; }
      if(norm.indexOf('tuong') !== -1){ answerHuong('tuong-linh-vat'); return; }
      if(norm.indexOf('thuyen') !== -1){ answerHuong('thuyen-buom'); return; }
      addBot('Bạn muốn hỏi hướng treo cho tranh, tượng nào?');
      addQuick(Object.keys(HUONG).map(function(k){return {key:k, label:HUONG[k].label};}), answerHuong);
      return;
    }
    if(hasToken(tokens,'menh')){
      for(var w2 in MENH_WORDS){ if(hasToken(tokens, w2)){ answerMenh(MENH_WORDS[w2]); return; } }
    }
    var giap = timConGiap(raw);
    if(giap === 'ty?'){
      addBot('Bạn hỏi tuổi Tý hay tuổi Tỵ?');
      addQuick([{key:'ty', label:ZODIAC.ty.label}, {key:'ty2', label:ZODIAC.ty2.label}], answerZodiac);
      return;
    }
    if(giap){ answerZodiac(giap); return; }
    var giftContext = hasToken(tokens,'tang') || hasToken(tokens,'qua') || hasToken(tokens,'mua');
    if(giftContext){
      if(norm.indexOf('doi tac') !== -1){ answerDoiTuong('doitac'); return; }
      if(norm.indexOf('thay co') !== -1 || norm.indexOf('giao vien') !== -1){ answerDoiTuong('thaycogiao'); return; }
      if(norm.indexOf('ong ba') !== -1){ answerDoiTuong('ongba'); return; }
      if(norm.indexOf('ban be') !== -1){ answerDoiTuong('banbe'); return; }
      var nguoi = timNguoiNhan(raw);
      if(nguoi){ answerDoiTuong(nguoi); return; }
    }
    if(norm.indexOf('phuc loc tho') !== -1){ answerTacPham('Phúc Lộc Thọ', ['phuc-loc-tho']); return; }
    if(norm.indexOf('ma dao') !== -1){ answerTacPham('Mã Đáo Thành Công', ['ngua-ma-dao','tuong-ngua']); return; }
    trackEvent('fs_widget_no_match', {raw: raw.slice(0, 120)});
    addBot('Chúng tôi chưa rõ ý bạn. Bạn chọn một mục bên dưới, hoặc gõ như: tuổi Ngọ, mệnh Hỏa, sinh năm 1995, quà tặng mẹ.');
    addQuick([
      {key:'zodiac', label:'Theo tuổi'},
      {key:'menh', label:'Theo mệnh'},
      {key:'huong', label:'Hướng treo'},
      {key:'dip', label:'Dịp tặng quà'},
      {key:'doituong', label:'Theo người nhận'}
    ], routeMain);
  }
  function send(){
    var v = input.value.trim();
    if(!v) return;
    addUser(v);
    input.value = '';
    handleFreeText(v);
  }
  launcher.addEventListener('click', function(){
    opened = !opened;
    panel.classList.toggle('open', opened);
    if(opened){
      trackEvent('fs_widget_open', {});
      if(body.children.length === 0){ showMainMenu(); }
    }
  });
  closeBtn.addEventListener('click', function(){ opened = false; panel.classList.remove('open'); });
  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', function(e){ if(e.key === 'Enter') send(); });
})();
