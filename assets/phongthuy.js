(function(){
  "use strict";
  var UP = (document.currentScript && document.currentScript.getAttribute("data-up")) || "";
  var DICH = [
    [/mừng thọ|thượng thọ/i,"dip-mung-tho"],[/thuyền buồm|phú quý/i,"thuyen-buom"],[/cưới|hạnh phúc|quà tặng vợ|quà tặng chồng/i,"dip-cuoi-ky-niem"],
    [/ấn rồng/i,"bieu-trung-di-san"],[/dê|gà |trâu|mèo/i,"linh-vat-cat-tuong"],[/chữ an/i,"an-hanh-phuc"],[/chặn giấy/i,"chan-giay-pha-le"],
    [/ngựa chiến|ngựa phi/i,"tuong-ngua"],[/mã đáo/i,"ngua-ma-dao"],[/cá chép/i,"ca-chep-va-hoa"],[/phúc lộc thọ/i,"phuc-loc-tho"],
    [/tượng linh vật/i,"loai-tuong"],[/tranh linh vật/i,"loai-tranh"],[/phật/i,"phat-giao-bo-de"],
    [/doanh nghiệp|hội nghị|vip|nước ngoài|giới hạn/i,"qua-doanh-nghiep"],[/thành công/i,"mot-chu-gui-trao"],
    [/mẹ|bố|thầy cô/i,"dip-tri-an"],[/khai trương/i,"dip-khai-truong"],[/tân gia/i,"dip-tan-gia"],[/thăng chức/i,"dip-thang-chuc"]];
  function searchLink(name){
    for (var i = 0; i < DICH.length; i++){ if (DICH[i][0].test(name)) return UP + "nhom-thu/" + DICH[i][1] + ".html"; }
    return UP + "nhom-thu/index.html";
  }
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
    + '  <div class="fs-foot">Gợi ý mang tính tham khảo văn hóa dân gian, không thay thế tư vấn chuyên sâu.</div>'
    + '</div>';
  var mount = document.createElement('div');
  mount.id = 'fs-widget-root';
  mount.innerHTML = html;
  document.body.appendChild(mount);
  var ZODIAC = {
    "ty":   {label:"Tý (Chuột)", menh:"Thủy", advice:"Tuổi Tý mệnh Thủy, hợp các gam màu đen, xanh dương, bạc và những món mang tính “nước” như cá chép, thuyền buồm. Vàng (Kim) sinh Thủy nên quà dát vàng 24K rất hợp mang lại may mắn, đặc biệt là dòng cá chép – hoa sen.",
      items:[{name:"Bộ sưu tập Cá chép – Hoa sen dát vàng", price:null, link:null}]},
    "suu":  {label:"Sửu (Trâu)", menh:"Thổ", advice:"Tuổi Sửu mệnh Thổ, hợp màu vàng đất, nâu, cam đất. Nên chọn quà mang ý nghĩa an vững, tích lũy như tranh chữ Phúc – Lộc – Thọ, ưu tiên tông ấm, đế chắc chắn.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]},
    "dan":  {label:"Dần (Hổ)", menh:"Mộc", advice:"Tuổi Dần mệnh Mộc, chính là “bản mệnh” của Hổ — tượng Hổ Phú Quý dát vàng là món quà rất được ưa chuộng để tặng người tuổi Dần, tượng trưng cho uy quyền và bản lĩnh. Nên đặt tượng ở phòng làm việc, hướng ra cửa nhưng không đối diện trực diện lối đi.",
      items:[{name:"Bộ sưu tập Tượng linh vật (Tượng Hổ, Tượng Rồng...)", price:null, link:null}]},
    "mao":  {label:"Mão (Mèo)", menh:"Mộc", advice:"Tuổi Mão mệnh Mộc, hợp màu xanh lá, xanh dương, nâu gỗ. Shop hiện chưa có tượng mèo riêng, nên gợi ý tranh Hoa Sen hoặc tranh chữ “An” — mang ý nghĩa nhẹ nhàng, thanh khiết, rất hợp tính cách tuổi Mão. Nên chọn mẫu có tông vàng làm điểm nhấn thay vì phủ vàng dày đặc.",
      items:[{name:"Tranh Chữ An Lá Bồ Đề Dát Vàng 24K", price:null, link:null},{name:"Bộ sưu tập Phật giáo", price:null, link:null}]},
    "thin": {label:"Thìn (Rồng)", menh:"Thổ", advice:"Tuổi Thìn mệnh Thổ, là tuổi có “linh vật riêng” đẹp nhất trong 12 con giáp. Ấn Rồng hoặc tượng Rồng dát vàng vừa đúng bản mệnh, vừa mang ý nghĩa quyền lực, thăng tiến — rất hợp tặng sếp, đối tác tuổi Thìn.",
      items:[{name:"Ấn Rồng dát vàng 24k", price:null, link:null},{name:"Ấn Rồng dát vàng 24k (bản lớn)", price:null, link:null}]},
    "ty2":  {label:"Tỵ (Rắn)", menh:"Hỏa", advice:"Tuổi Tỵ mệnh Hỏa, hợp màu đỏ, cam, hồng, tím. Shop chưa có tượng rắn, nên ưu tiên tranh chữ thư pháp nền đỏ/cam như chữ Phát, chữ Thành Công — vừa hợp mệnh Hỏa vừa mang ý nghĩa thăng tiến.",
      items:[{name:"Tranh Chữ Phát dát vàng 24k", price:null, link:null}]},
    "ngo":  {label:"Ngọ (Ngựa)", menh:"Hỏa", advice:"Tuổi Ngọ mệnh Hỏa — đúng bản mệnh của dòng tranh “Mã Đáo Thành Công” rất nổi tiếng của shop. Ngựa tượng trưng cho sự nghiệp hanh thông, phù hợp tặng dịp thăng chức, khai trương, hoặc mừng sinh nhật người tuổi Ngọ.",
      items:[{name:"Ngựa Chiến Thắng dát vàng 24k (Mẫu 2)", price:null, link:null},{name:"Ngựa Phi Nước Đại dát vàng 24k", price:null, link:null}]},
    "mui":  {label:"Mùi (Dê)", menh:"Thổ", advice:"Tuổi Mùi mệnh Thổ, hợp màu vàng đất, nâu. Tượng Dê Cát Tường dát vàng là lựa chọn trực tiếp và ý nghĩa nhất — biểu tượng của sự an lành, sung túc, rất hợp làm quà tân gia hoặc mừng thọ người tuổi Mùi.",
      items:[{name:"Tượng Dê Cát Tường dát vàng 24k", price:null, link:null}]},
    "than": {label:"Thân (Khỉ)", menh:"Kim", advice:"Tuổi Thân mệnh Kim, hợp màu trắng, vàng ánh kim, ghi bạc — vì vậy hầu hết dòng quà dát vàng 24K của shop đều rất hợp mệnh Kim. Có thể chọn theo dịp tặng (sinh nhật, thăng chức...) thay vì theo linh vật, vì shop chưa có tượng khỉ riêng.",
      items:[{name:"Bộ sưu tập Phú quý (Mã đáo, Hạnh phúc dát vàng...)", price:null, link:null}]},
    "dau":  {label:"Dậu (Gà)", menh:"Kim", advice:"Tuổi Dậu mệnh Kim, hợp màu trắng, vàng, bạc. Tranh Đôi Gà dát vàng là món quà đúng linh vật, tượng trưng cho sự sum vầy, cát tường — thường được chọn làm quà Tết hoặc tân gia cho người tuổi Dậu.",
      items:[{name:"Quà tặng Tranh Đôi Gà dát vàng 24k", price:null, link:null}]},
    "tuat": {label:"Tuất (Chó)", menh:"Thổ", advice:"Tuổi Tuất mệnh Thổ, hợp màu vàng đất, nâu đỏ. Shop chưa có tượng chó, nên ưu tiên dòng tranh Phúc Lộc Thọ hoặc tranh phong cảnh — mang ý nghĩa trung thành, an ổn, gắn bó lâu dài, đúng tinh thần tuổi Tuất.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]},
    "hoi":  {label:"Hợi (Lợn)", menh:"Thủy", advice:"Tuổi Hợi mệnh Thủy, hợp màu đen, xanh dương, bạc. Shop chưa có tượng lợn, nên chọn theo mệnh Thủy: dòng Cá chép – Hoa sen hoặc Thuyền buồm dát vàng — đều mang ý nghĩa tài lộc, thuận lợi rất hợp tuổi Hợi.",
      items:[{name:"Bộ sưu tập Cá chép – Hoa sen dát vàng", price:null, link:null}]}
  };
  var MENH = {
        "kim": {label:"Kim", color:"trắng, vàng ánh kim, ghi bạc", hop:"Thổ sinh Kim, Kim hợp Kim", ky:"Hỏa khắc Kim", advice:"Mệnh Kim gần như là mệnh “thuận” nhất với dòng sản phẩm dát vàng 24K, vì vàng thuộc hành Kim — mang ý nghĩa tương hợp, tăng vượng khí. Ưu tiên các mẫu tượng, tranh có diện tích dát vàng lớn, ánh kim rõ.",
                     items:[{name:"Bộ sưu tập Tượng linh vật dát vàng 24K", price:null, link:null},{name:"Bộ sưu tập Phú quý (Thuyền buồm, Hạnh phúc dát vàng...)", price:null, link:null}]},
        "moc": {label:"Mộc", color:"xanh lá, xanh dương (Thủy sinh Mộc)", hop:"Thủy sinh Mộc, Mộc hợp Mộc", ky:"Kim khắc Mộc", advice:"Mệnh Mộc bị Kim khắc theo ngũ hành, nên khi chọn quà dát vàng cho người mệnh Mộc, nên ưu tiên mẫu có khung gỗ tự nhiên, tông xanh lá/xanh dương làm chủ đạo, dùng vàng như điểm nhấn thay vì phủ vàng toàn bộ. Dòng tranh Hoa Sen, Tùng Hạc khung gỗ là lựa chọn hài hòa.",
                     items:[{name:"Bộ sưu tập Cá chép – Hoa sen dát vàng", price:null, link:null},{name:"Bộ sưu tập Phật giáo (Hoa Sen)", price:null, link:null}]},
        "thuy":{label:"Thủy", color:"đen, xanh dương, xám", hop:"Kim sinh Thủy, Thủy hợp Thủy", ky:"Thổ khắc Thủy", advice:"Mệnh Thủy được Kim sinh (Kim sinh Thủy), nên quà dát vàng rất hợp về mặt ngũ hành. Ưu tiên các sản phẩm mang hình tượng nước như cá chép vượt vũ môn, thuyền buồm — vừa hợp mệnh vừa mang ý nghĩa thuận lợi, hanh thông.",
                     items:[{name:"Bộ sưu tập Cá chép – Hoa sen dát vàng", price:null, link:null},{name:"Bộ sưu tập Phú quý (Thuyền buồm dát vàng...)", price:null, link:null}]},
        "hoa": {label:"Hỏa", color:"đỏ, cam, hồng, tím", hop:"Mộc sinh Hỏa, Hỏa hợp Hỏa", ky:"Thủy khắc Hỏa", advice:"Mệnh Hỏa hợp với Mộc sinh Hỏa và bản thân sắc đỏ/cam. Nên chọn các mẫu tranh chữ thư pháp nền đỏ, tranh ngựa (Mã Đáo Thành Công) — ngựa vốn thuộc hành Hỏa, rất hợp mệnh.",
                     items:[{name:"Bộ sưu tập Mã Đáo Thành Công", price:null, link:null},{name:"Bộ sưu tập Phúc Lộc Thọ (tranh chữ thư pháp)", price:null, link:null}]},
        "tho": {label:"Thổ", color:"vàng đất, nâu, cam đất", hop:"Hỏa sinh Thổ, Thổ hợp Thổ", ky:"Mộc khắc Thổ", advice:"Mệnh Thổ được Hỏa sinh và bản thân là mệnh “đất”, khá dễ chọn quà dát vàng vì tông vàng ấm hài hòa với Thổ. Ưu tiên nhóm Phúc Lộc Thọ, tượng linh vật đế đá/gỗ chắc chắn — mang ý nghĩa vững bền.",
                     items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null},{name:"Bộ sưu tập Tượng linh vật", price:null, link:null}]}
  };
  var HUONG = {
    "ma-dao": {label:"Tranh/Tượng Mã Đáo Thành Công", advice:"Nên treo tại phòng khách hoặc phòng làm việc, hướng Nam hoặc Đông Nam (vượng Hỏa, hợp mệnh ngựa), tránh treo trong phòng ngủ, phòng bếp hoặc nhà vệ sinh. Có hai cách đặt phổ biến: đầu ngựa hướng ra cửa chính nếu muốn xông pha, mở rộng sự nghiệp; hoặc đầu ngựa hướng vào trong nhà nếu muốn “rước” tài lộc, khách hàng vào. Nên treo/đặt ở độ cao ngang tầm mắt, nơi trang trọng, dễ nhìn thấy khi khách bước vào.",
      items:[{name:"Bộ sưu tập Mã Đáo Thành Công", price:null, link:null}]},
    "ca-chep": {label:"Tranh Cá Chép vượt Vũ Môn", advice:"Hợp treo ở phòng khách hoặc phòng làm việc, hướng Bắc (Thủy) hoặc Đông (Mộc, Thủy sinh Mộc). Nên treo với đầu cá hướng lên trên, thể hiện ý chí “vượt vũ môn hóa rồng”. Tránh treo đối diện trực tiếp bàn thờ hoặc cửa nhà vệ sinh.",
      items:[{name:"Bộ sưu tập Cá chép – Hoa sen dát vàng", price:null, link:null},{name:"Tranh linh vật (Bát Mã, Cá chép hoa sen...)", price:null, link:null}]},
    "hoa-sen": {label:"Tranh Hoa Sen", advice:"Hoa sen mang ý nghĩa thanh tịnh, an nhiên nên hợp với hầu hết mọi hướng và không gian — phù hợp nhất là phòng thờ, phòng khách hoặc phòng làm việc cần sự tĩnh tâm. Với gia đình theo đạo Phật, có thể treo gần bàn thờ (không đặt cao hơn tượng thờ).",
      items:[{name:"Bộ sưu tập Phật giáo", price:null, link:null}]},
    "chu-thu-phap": {label:"Tranh chữ thư pháp (Phúc/Lộc/Thọ/Tâm/An/Đức)", advice:"Nên treo ở phòng khách hoặc phòng thờ, vị trí trang trọng, ngang tầm mắt để thể hiện rõ thông điệp. Chữ Phúc – Lộc – Thọ hợp treo chung ba bức; chữ Tâm – An hợp phòng làm việc, phòng đọc sách để giữ sự tĩnh tại.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]},
    "tuong-linh-vat": {label:"Tượng linh vật (Hổ, Rồng, Dê...)", advice:"Đặt ở phòng khách hoặc phòng làm việc, tại vị trí vững chãi, tránh đặt trong phòng ngủ. Tượng Hổ nên đặt hướng ra ngoài nhưng không đối diện trực diện cửa chính hoặc giường ngủ. Tượng Rồng nên đặt ở vị trí cao, trang trọng, thể hiện sự tôn kính.",
      items:[{name:"Bộ sưu tập Tượng linh vật", price:null, link:null}]},
    "thuyen-buom": {label:"Thuyền buồm dát vàng", advice:"Thường đặt tại quầy lễ tân, phòng làm việc hoặc phòng khách của doanh nghiệp — biểu tượng “thuận buồm xuôi gió”. Nên đặt mũi thuyền hướng vào trong nhà/phòng để đón tài lộc vào, tránh hướng thẳng ra cửa chính khiến tài lộc “trôi ra ngoài”.",
      items:[{name:"Bộ sưu tập Phú quý (Hạnh phúc dát vàng, Pha lê đúc vàng...)", price:null, link:null}]}
  };
  var DIP = {
    "khai-truong": {label:"Khai trương / mở văn phòng", advice:"Ưu tiên các món mang ý nghĩa thuận lợi, hanh thông: thuyền buồm, tranh Mã Đáo Thành Công, hoặc tượng linh vật cỡ lớn đặt tại sảnh. Đây cũng là dịp phù hợp để in logo doanh nghiệp lên hộp quà.",
      items:[{name:"Bộ sưu tập Mã Đáo Thành Công", price:null, link:null},{name:"Quà tặng doanh nghiệp", price:null, link:null}]},
    "tan-gia": {label:"Tân gia", advice:"Hợp nhất là tranh Phúc Lộc Thọ, tranh Hoa Sen hoặc bộ Cá chép – Hoa sen — mang ý nghĩa an cư, sung túc cho tổ ấm mới.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]},
    "thang-chuc": {label:"Thăng chức / kỷ niệm sự nghiệp", advice:"Tranh chữ “Thành Công”, tranh Mã Đáo Thành Công hoặc Ấn Rồng là những lựa chọn được khách hàng chọn nhiều nhất cho dịp này — vừa sang trọng vừa đúng thông điệp.",
      items:[{name:"Quà tặng Tranh Chữ Thư Pháp Thành Công dát vàng 24k", price:null, link:null},{name:"Bộ sưu tập Mã Đáo Thành Công", price:null, link:null}]},
    "sinh-nhat": {label:"Sinh nhật", advice:"Nên chọn theo tuổi/mệnh của người nhận để món quà thêm ý nghĩa cá nhân hóa — có thể hỏi trợ lý mục “Theo tuổi” hoặc “Theo mệnh” để ra gợi ý chính xác hơn.",
      items:[{name:"Quà tặng sinh nhật", price:null, link:null}]},
    "mung-tho": {label:"Mừng thọ ông bà, cha mẹ", advice:"Dòng tranh Tùng Hạc Diên Niên, chữ Thọ, hoặc tranh Mừng Thọ dát vàng là lựa chọn kinh điển — biểu tượng trường thọ, phúc lộc dồi dào.",
      items:[{name:"Quà tặng Tranh Mừng Thọ dát vàng 24k", price:null, link:null},{name:"Quà tặng Tranh Chữ Đại Thượng Thọ Hoa Sen dát vàng 24k", price:null, link:null}]},
    "cuoi": {label:"Cưới hỏi / kỷ niệm ngày cưới", advice:"Ưu tiên các sản phẩm mang ý nghĩa hạnh phúc, viên mãn — bộ sưu tập Hạnh Phúc dát vàng hoặc tranh đôi (đôi chim, đôi cá) là lựa chọn phù hợp.",
      items:[{name:"Quà cưới, kỷ niệm ngày cưới", price:null, link:null},{name:"Bộ sưu tập Hạnh phúc dát vàng", price:null, link:null}]},
    "doanh-nghiep": {label:"Hội nghị khách hàng / đối tác", advice:"Nên chọn các sản phẩm có thể in logo, số lượng đồng bộ — chặn giấy pha lê dát vàng, tranh chữ khổ vừa là lựa chọn phổ biến cho quà tặng số lượng lớn.",
      items:[{name:"Quà tặng hội nghị khách hàng", price:null, link:null},{name:"Chặn Giấy Ngựa Pha Lê Vàng Lá 24k", price:null, link:null}]},
    "vip": {label:"Khách VIP / đối tác nước ngoài", advice:"Nên chọn các mẫu cao cấp, kích thước lớn, có câu chuyện văn hóa Việt rõ ràng để giới thiệu — tượng linh vật cỡ đại hoặc tranh phiên bản giới hạn là phù hợp nhất.",
      items:[{name:"Quà tặng khách hàng VIP", price:null, link:null},{name:"Quà tặng khách nước ngoài", price:null, link:null},{name:"Phiên bản giới hạn", price:null, link:null}]}
  };
  var DOITUONG = {
    "vo": {label:"Vợ", advice:"Ưu tiên các sản phẩm mang ý nghĩa hạnh phúc, dịu dàng, sang trọng — tranh Hoa Sen, tranh đôi chim, hoặc bộ sưu tập Hạnh phúc dát vàng đều là lựa chọn được nhiều người chọn.",
      items:[{name:"Quà tặng vợ", price:null, link:null}]},
    "chong": {label:"Chồng", advice:"Ưu tiên các sản phẩm mang ý nghĩa bản lĩnh, thành đạt — tượng linh vật (Hổ, Rồng, Ngựa), tranh chữ Thành Công, hoặc thuyền buồm đều phù hợp.",
      items:[{name:"Quà tặng chồng", price:null, link:null}]},
    "cha": {label:"Bố / Cha", advice:"Ưu tiên các sản phẩm mang ý nghĩa vững chãi, trường thọ — tranh chữ Thọ, tranh Tùng Hạc, hoặc tượng linh vật theo đúng tuổi của bố là lựa chọn được đánh giá cao.",
      items:[{name:"Quà tặng bố", price:null, link:null}]},
    "me": {label:"Mẹ", advice:"Ưu tiên các sản phẩm nhẹ nhàng, tinh tế — tranh Hoa Sen, tranh chữ An/Tâm, hoặc tranh chữ Thọ Hoa Sen đều rất được ưa chuộng làm quà tặng mẹ.",
      items:[{name:"Quà tặng mẹ", price:null, link:null}]},
    "thaycogiao": {label:"Thầy cô giáo", advice:"Ưu tiên các sản phẩm trang nhã, ý nghĩa tri ân — tranh chữ Tâm/Đức, hoặc tranh Hoa Sen là lựa chọn phù hợp và không quá phô trương.",
      items:[{name:"Quà tặng thầy cô giáo", price:null, link:null}]},
    "sep": {label:"Sếp", advice:"Ưu tiên các sản phẩm sang trọng, thể hiện sự trân trọng nhưng không phô trương — tranh Mã Đáo Thành Công, tranh chữ Thành Công, hoặc tượng linh vật theo tuổi của sếp đều là lựa chọn được đánh giá cao.",
      items:[{name:"Quà tặng khách hàng VIP", price:null, link:null},{name:"Bộ sưu tập Mã Đáo Thành Công", price:null, link:null}]},
    "doitac": {label:"Đối tác", advice:"Ưu tiên các sản phẩm có thể in logo, thể hiện sự chuyên nghiệp — thuyền buồm, tranh Mã Đáo Thành Công, hoặc chặn giấy pha lê dát vàng đều phù hợp cho quà tặng đối tác.",
      items:[{name:"Quà tặng doanh nghiệp", price:null, link:null},{name:"Quà tặng khách nước ngoài", price:null, link:null}]},
    "banbe": {label:"Bạn bè", advice:"Ưu tiên các sản phẩm vừa túi tiền, ý nghĩa nhẹ nhàng — tranh chữ thư pháp khổ nhỏ hoặc tranh Hoa Sen là lựa chọn phổ biến để tặng bạn bè.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]},
    "ongba": {label:"Ông bà", advice:"Ưu tiên dòng tranh Tùng Hạc Diên Niên, chữ Thọ, hoặc tranh Mừng Thọ dát vàng — biểu tượng trường thọ, phúc lộc dồi dào, rất phù hợp làm quà tặng ông bà.",
      items:[{name:"Bộ sưu tập Phúc Lộc Thọ", price:null, link:null}]}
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
    addBot('Sinh năm <b>' + year + '</b> ( ' + info.canChi + ' ) — tuổi <b>' + z.label + '</b>, mệnh <b>' + m.label + '</b> ( nạp âm: ' + info.napAmTen + ' ).<br>' + z.advice + '<br><br>Về mệnh: ' + m.advice);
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
    items.forEach(function(it){
      var wrap = document.createElement('div');
      wrap.className = 'fs-card';
      var effectiveLink = it.link || searchLink(it.name);
      var linkHtml = '<a class="fs-go" href="' + effectiveLink + '" >Xem tác phẩm →</a>';
            wrap.innerHTML = '<div class="fs-name"></div>' + linkHtml;
      wrap.querySelector('.fs-name').textContent = it.name;
      var goLink = wrap.querySelector('a.fs-go');
      goLink.addEventListener('click', function(){
        trackEvent('fs_widget_product_click', {product: it.name, hasDirectLink: !!it.link});
      });
      body.appendChild(wrap);
    });
    scrollDown();
  }
  function addContactCTA(context){
    var wrap = document.createElement('div');
    wrap.className = 'fs-contact';
    wrap.innerHTML = '<div class="fs-contact-title">Với quà tặng số lượng lớn / giá trị cao, bạn nên trao đổi trực tiếp với tư vấn viên để được báo giá và tư vấn khắc logo chính xác nhất:</div>'
      + '<div class="fs-contact-row">'
      + '<a class="fs-zalo" href="' + LIENHE.zaloUrl + '" target="_blank" rel="noopener">💬 Chat Zalo</a>'
      + '<a class="fs-hotline" href="' + LIENHE.hotlineTel + '">📞 ' + LIENHE.hotlineDisplay + '</a>'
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
    addBot('Chào bạn 👋 Mình là trợ lý phong thủy của Quà tặng dát vàng VT Gold. Bạn muốn mình tư vấn theo hướng nào? (Bạn cũng có thể gõ thẳng năm sinh, ví dụ "sinh năm 1995 hợp quà gì")');
    addQuick([
      {key:'zodiac', label:'🐉 Theo tuổi / con giáp'},
      {key:'menh', label:'🌙 Theo mệnh ngũ hành'},
      {key:'huong', label:'🖼️ Hướng treo tranh/vật phẩm'},
      {key:'dip', label:'🎁 Theo dịp tặng quà'},
      {key:'doituong', label:'👪 Theo người nhận quà'}
    ], routeMain);
  }
  function routeMain(key){
    if(key === 'zodiac'){
      addBot('Bạn (hoặc người nhận quà) tuổi con gì?');
      addQuick(Object.keys(ZODIAC).map(function(k){return {key:k, label:ZODIAC[k].label};}), function(k){ answerZodiac(k); });
    } else if(key === 'menh'){
      addBot('Người nhận quà mệnh gì?');
      addQuick(Object.keys(MENH).map(function(k){return {key:k, label:'Mệnh ' + MENH[k].label};}), function(k){ answerMenh(k); });
    } else if(key === 'huong'){
      addBot('Bạn đang phân vân loại tranh/vật phẩm nào?');
      addQuick(Object.keys(HUONG).map(function(k){return {key:k, label:HUONG[k].label};}), function(k){ answerHuong(k); });
    } else if(key === 'dip'){
      addBot('Đây là quà tặng cho dịp nào?');
      addQuick(Object.keys(DIP).map(function(k){return {key:k, label:DIP[k].label};}), function(k){ answerDip(k); });
    } else if(key === 'doituong'){
      addBot('Bạn muốn mua quà tặng cho ai?');
      addQuick(Object.keys(DOITUONG).map(function(k){return {key:k, label:DOITUONG[k].label};}), function(k){ answerDoiTuong(k); });
    }
  }
  function afterAnswer(){
    setTimeout(function(){
      addBot('Bạn muốn hỏi thêm điều gì khác không?');
      addQuick([{key:'menu', label:'⤴️ Về menu chính'}], function(){ showMainMenu(); });
    }, 350);
  }
  function answerZodiac(k){
    var z = ZODIAC[k];
    addBot('<b>' + z.label + '</b> — mệnh <b>' + z.menh + '</b>.<br>' + z.advice);
    addItems(z.items);
    trackEvent('fs_widget_answer', {category:'zodiac', key:k});
    afterAnswer();
  }
  function answerMenh(k){
    var m = MENH[k];
          addBot('<b>Mệnh ' + m.label + '</b> — hợp màu: ' + m.color + '.<br>Ngũ hành tương sinh: ' + m.hop + ' &nbsp;|&nbsp; Tương khắc: ' + m.ky + '.<br>' + m.advice);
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
  var ZODIAC_WORDS = {
    "ty":"ty","chuot":"ty",
    "suu":"suu","trau":"suu",
    "dan":"dan","ho":"dan",
    "mao":"mao","meo":"mao",
    "thin":"thin","rong":"thin",
    "ti":"ty2","ran":"ty2",
    "ngo":"ngo","ngua":"ngo",
    "mui":"mui","de":"mui",
    "than":"than","khi":"than",
    "dau":"dau","ga":"dau",
    "tuat":"tuat","cho":"tuat",
    "hoi":"hoi","lon":"hoi","heo":"hoi"
  };
  var MENH_WORDS = {"kim":"kim","moc":"moc","thuy":"thuy","hoa":"hoa","tho":"tho"};
  var DOITUONG_WORDS = {"vo":"vo","chong":"chong","bo":"cha","cha":"cha","me":"me","ma":"me",
    "sep":"sep","banbe":"banbe","ongba":"ongba"};
  function normalize(s){ return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d'); }
  function tokenize(s){ return normalize(s).replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(Boolean); }
  function hasToken(tokens, word){ return tokens.indexOf(word) !== -1; }
  var OPENERS=['Da de minh xem thu nhe','Theo phong thuy dan gian thi','Minh goi y cho ban the nay','Duoc roi day la goi y phu hop','Minh tra cuu thu nhe cho minh chut'];
  var FOLLOWUPS=['Ban muon hoi them dieu gi khac khong','Minh co the giup gi them cho ban khong','Ban can tu van them muc nao nua khong','Con dieu gi ban muon hoi them khong','Ban co muon xem them goi y khac khong'];
  function pickRandom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
  function typingDelay(text){ var len=(text||'').length; return Math.min(1400, Math.max(350, len*8)); }
  function handleFreeText(raw){
    var norm = normalize(raw);
    var tokens = tokenize(raw);
    var yearMatch = raw.match(/\b(18|19|20)\d{2}\b/);
    if(yearMatch){
      var year = parseInt(yearMatch[0], 10);
      if(year >= 1930 && year <= 2027){ answerByYear(year); return; }
    }
    if(norm.indexOf('khai truong') !== -1){ answerDip('khai-truong'); return; }
    if(norm.indexOf('tan gia') !== -1){ answerDip('tan-gia'); return; }
    if(norm.indexOf('thang chuc') !== -1 || norm.indexOf('len chuc') !== -1){ answerDip('thang-chuc'); return; }
    if(norm.indexOf('sinh nhat') !== -1){ answerDip('sinh-nhat'); return; }
    if(norm.indexOf('mung tho') !== -1 || norm.indexOf('len lao') !== -1){ answerDip('mung-tho'); return; }
    if(norm.indexOf('cuoi') !== -1 && (norm.indexOf('dam cuoi') !== -1 || norm.indexOf('ky niem') !== -1 || norm.indexOf('qua cuoi') !== -1 || norm.indexOf('dam') !== -1)){ answerDip('cuoi'); return; }
    if(norm.indexOf('hoi nghi') !== -1 || norm.indexOf('doanh nghiep') !== -1){ answerDip('doanh-nghiep'); return; }
    if(norm.indexOf('khach vip') !== -1 || norm.indexOf(' vip') !== -1 || norm.indexOf('nuoc ngoai') !== -1){ answerDip('vip'); return; }
    if(norm.indexOf('huong') !== -1 || norm.indexOf('treo') !== -1){
      if(norm.indexOf('ma dao') !== -1 || norm.indexOf('ngua') !== -1){ answerHuong('ma-dao'); return; }
      if(norm.indexOf('ca chep') !== -1){ answerHuong('ca-chep'); return; }
      if(norm.indexOf('hoa sen') !== -1){ answerHuong('hoa-sen'); return; }
      if(norm.indexOf('thu phap') !== -1 || (hasToken(tokens,'chu') && norm.indexOf('huong') !== -1)){ answerHuong('chu-thu-phap'); return; }
      if(norm.indexOf('tuong') !== -1){ answerHuong('tuong-linh-vat'); return; }
      if(norm.indexOf('thuyen') !== -1){ answerHuong('thuyen-buom'); return; }
      addBot('Bạn đang hỏi hướng treo cho loại tranh/vật phẩm nào?');
      addQuick(Object.keys(HUONG).map(function(k){return {key:k, label:HUONG[k].label};}), answerHuong);
      return;
    }
    if(hasToken(tokens,'menh')){
      for(var w2 in MENH_WORDS){ if(hasToken(tokens, w2)){ answerMenh(MENH_WORDS[w2]); return; } }
    }
    if(hasToken(tokens,'tuoi') || norm.indexOf('con giap') !== -1 || norm.indexOf('cam tinh') !== -1){
      for(var w in ZODIAC_WORDS){ if(hasToken(tokens, w)){ answerZodiac(ZODIAC_WORDS[w]); return; } }
    }
    var giftContext = hasToken(tokens,'tang') || hasToken(tokens,'qua') || hasToken(tokens,'mua');
    if(giftContext){
      if(norm.indexOf('doi tac') !== -1){ answerDoiTuong('doitac'); return; }
      if(norm.indexOf('thay co') !== -1 || norm.indexOf('giao vien') !== -1){ answerDoiTuong('thaycogiao'); return; }
      if(norm.indexOf('ong ba') !== -1){ answerDoiTuong('ongba'); return; }
      if(norm.indexOf('ban be') !== -1){ answerDoiTuong('banbe'); return; }
      for(var w3 in DOITUONG_WORDS){ if(hasToken(tokens, w3)){ answerDoiTuong(DOITUONG_WORDS[w3]); return; } }
    }
    trackEvent('fs_widget_no_match', {raw: raw.slice(0, 120)});
    addBot('Mình chưa bắt được đúng ý bạn 🙏 Bạn thử chọn nhanh một trong các mục dưới đây, hoặc gõ rõ hơn kiểu "tuổi Ngọ", "mệnh Hỏa", "sinh năm 1995", "quà tặng vợ", "hướng treo tranh cá chép"...');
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
