"use strict"; // Bật chế độ nghiêm ngặt để trình duyệt cảnh báo một số lỗi JavaScript thường gặp.

    /* ================================================================
       1. LẤY CÁC PHẦN TỬ HTML CẦN ĐIỀU KHIỂN
       ================================================================ */

    // Lấy nút phong bì để gắn sự kiện mở thư.
    const openEnvelopeButton = document.getElementById("openEnvelopeButton");

    // Lấy dòng hướng dẫn dưới phong bì để đổi nội dung sau khi mở.
    const envelopeHint = document.getElementById("envelopeHint");

    // Lấy phần nội dung chính đang ẩn.
    const experience = document.getElementById("experience");

    // Lấy khu vực đếm ngược để cập nhật trạng thái đã đến năm mới.
    const countdownSection = document.getElementById("countdownSection");

    // Lấy lưới đồng hồ để có thể ẩn lưới khi thời khắc năm mới đến.
    const countdownGrid = document.getElementById("countdownGrid");

    // Lấy dòng thông báo hoàn thành đếm ngược.
    const countdownDone = document.getElementById("countdownDone");

    // Lấy bốn vị trí hiển thị ngày, giờ, phút và giây.
    const daysValue = document.getElementById("daysValue");
    const hoursValue = document.getElementById("hoursValue");
    const minutesValue = document.getElementById("minutesValue");
    const secondsValue = document.getElementById("secondsValue");

    // Lấy khu vực chúc mừng để hiển thị khi đồng hồ về 0.
    const celebrationSection = document.getElementById("celebrationSection");

    // Lấy vùng chữ chúc để JavaScript tạo hiệu ứng đánh máy.
    const typedWish = document.getElementById("typedWish");

    // Lấy nút bất ngờ ở cuối trang.
    const surpriseButton = document.getElementById("surpriseButton");

    // Lấy vị trí sẽ hiển thị câu nhắn riêng sau khi bấm nút bất ngờ.
    const secretMessage = document.getElementById("secretMessage");

    // Lấy canvas dùng để vẽ pháo hoa.
    const fireworksCanvas = document.getElementById("fireworksCanvas");

    // Lấy ngữ cảnh vẽ 2D của canvas; toàn bộ hạt pháo hoa sẽ được vẽ thông qua đối tượng này.
    const canvasContext = fireworksCanvas.getContext("2d");

    // Lấy nút bật/tắt nhạc nền.
    const musicToggleButton = document.getElementById("musicToggleButton");

    // Lấy biểu tượng âm nhạc để đổi khi nhạc phát hoặc tạm dừng.
    const musicIcon = document.getElementById("musicIcon");

    // Lấy dòng chữ trạng thái của nút nhạc.
    const musicLabel = document.getElementById("musicLabel");

    // Lấy phần tử audio chứa file nhac.mp3.
    const backgroundMusic = document.getElementById("backgroundMusic");

    /* ================================================================
       2. CÁC THÔNG TIN CÓ THỂ TỰ CHỈNH SỬA
       ================================================================ */

    // SỬA Ở ĐÂY: đổi tên người nhận nếu muốn dùng trang này cho người khác.
    const recipientName = "Na Na";

    // SỬA Ở ĐÂY: đổi tên người gửi nếu muốn thay chữ ký.
    const senderName = "Tuấn Kiệt";

    // SỬA Ở ĐÂY: toàn bộ lời chúc sẽ được hiện dần theo từng ký tự.
    // Ký tự \n tạo dòng mới; hai ký tự \n liên tiếp tạo khoảng cách giữa hai đoạn.
    const fullWishText =
      "Na Na à, vậy là mình lại cùng nhau bước sang một năm mới.\n\n" +
      "Anh muốn cảm ơn em vì đã ở lại, vì những lúc lắng nghe, sẻ chia và cùng anh đi qua cả những ngày không dễ dàng. Anh trân trọng những điều bình dị mà mình đã có, kể cả những khoảnh khắc rất nhỏ.\n\n" +
      "Anh không mong năm mới lúc nào cũng hoàn hảo. Anh chỉ mong cả hai luôn chân thành, biết lắng nghe và tử tế với nhau; có chuyện vui thì cùng chia sẻ, có điều chưa vui thì bình tĩnh nói với nhau.\n\n" +
      "Chúc em năm 2027 thật nhiều sức khỏe, bình yên, có thêm những điều khiến em vui và luôn tự tin với lựa chọn của mình. Cảm ơn em vì đã ở lại.\n\n" +
      "— " + senderName;

    // SỬA Ở ĐÂY: câu nhắn ngắn hiện ra sau khi người xem nhấn nút bất ngờ.
    const privateMessage = "Cảm ơn em vì đã đến, đã ở lại và cùng anh đi qua những ngày tháng vừa rồi. Dù phía trước còn nhiều điều chưa biết trước, anh vẫn mong người đồng hành cùng anh trong những năm tháng tiếp theo sẽ luôn là em. Mong Na Na của anh luôn bình an, vui vẻ và được yêu thương thật nhiều. Năm mới, mình lại cùng nhau viết tiếp những kỷ niệm đẹp nhé. ♥";

    // Tạo thời điểm 0 giờ ngày 1 tháng 1 năm 2027 theo múi giờ địa phương trên thiết bị người xem.
    // Lưu ý: tháng trong JavaScript bắt đầu từ 0, vì vậy tháng 1 được viết là số 0.
    const newYearMoment = new Date(2027, 0, 1, 0, 0, 0, 0);

    /* ================================================================
       3. CÁC BIẾN TRẠNG THÁI
       ================================================================ */

    // Biến này ghi nhớ phong bì đã được mở hay chưa, tránh mở lặp nhiều lần.
    let envelopeHasOpened = false;

    // Biến này ghi nhớ lời chúc đã được kích hoạt hay chưa, tránh chạy pháo hoa nhiều lần.
    let celebrationHasStarted = false;

    // Biến lưu ID của bộ hẹn giờ đếm ngược, để có thể dừng đúng lúc.
    let countdownTimerId = null;

    // Biến ghi nhớ hiệu ứng đánh máy đã bắt đầu hay chưa.
    let typingHasStarted = false;

    // Biến ghi nhớ trạng thái phát nhạc.
    let musicIsPlaying = false;

    // Biến ghi nhớ trình duyệt đã nhận thao tác chạm/nhấn của người xem hay chưa.
    // Trang không tự phát nhạc; biến này chỉ ghi nhận tương tác đầu tiên.
    let viewerHasInteracted = false;

    // Mảng lưu các hạt pháo hoa đang chuyển động trên canvas.
    let fireworkParticles = [];

    // Biến lưu ID của vòng lặp requestAnimationFrame để quản lý hoạt ảnh.
    let fireworksAnimationId = null;

    // Biến lưu bộ hẹn giờ tạo các đợt pháo hoa liên tiếp.
    let fireworksIntervalId = null;

    // Biến lưu bộ hẹn giờ kết thúc phần trình diễn pháo hoa.
    let fireworksStopTimerId = null;

    // Biến cho biết pháo hoa hiện đang chạy hay đã dừng.
    let fireworksAreRunning = false;

    // Kiểm tra thiết bị có yêu cầu giảm chuyển động hay không để giảm hiệu ứng.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ================================================================
       4. HÀM ĐỊNH DẠNG SỐ VÀ CẬP NHẬT ĐỒNG HỒ
       ================================================================ */

    // Hàm padNumber nhận một số và thêm số 0 phía trước nếu số đó nhỏ hơn 10.
    // Ví dụ: padNumber(7) trả về "07", còn padNumber(12) trả về "12".
    function padNumber(number) {
      return String(number).padStart(2, "0");
    }

    // Hàm updateCountdown tính thời gian còn lại đến nửa đêm ngày 01/01/2027.
    function updateCountdown() {
      // Lấy thời điểm hiện tại theo đồng hồ của thiết bị người xem.
      const currentMoment = new Date();

      // Tính chênh lệch mili giây giữa thời khắc năm mới và hiện tại.
      const remainingMilliseconds = newYearMoment.getTime() - currentMoment.getTime();

      // Nếu thời gian còn lại bằng hoặc nhỏ hơn 0, năm mới đã đến.
      if (remainingMilliseconds <= 0) {
        // Gọi hàm hiển thị lời chúc và pháo hoa.
        startCelebration();

        // Dừng hàm tại đây vì không cần tính các đơn vị thời gian âm.
        return;
      }

      // Đổi mili giây còn lại thành tổng số giây và làm tròn xuống.
      const totalSeconds = Math.floor(remainingMilliseconds / 1000);

      // Tính số ngày đầy đủ còn lại.
      const remainingDays = Math.floor(totalSeconds / 86400);

      // Tính số giờ còn lại sau khi trừ các ngày đầy đủ.
      const remainingHours = Math.floor((totalSeconds % 86400) / 3600);

      // Tính số phút còn lại sau khi trừ ngày và giờ.
      const remainingMinutes = Math.floor((totalSeconds % 3600) / 60);

      // Tính số giây còn lại sau khi trừ ngày, giờ và phút.
      const remainingSeconds = totalSeconds % 60;

      // Đưa số ngày lên giao diện, luôn có ít nhất hai chữ số.
      daysValue.textContent = padNumber(remainingDays);

      // Đưa số giờ lên giao diện.
      hoursValue.textContent = padNumber(remainingHours);

      // Đưa số phút lên giao diện.
      minutesValue.textContent = padNumber(remainingMinutes);

      // Đưa số giây lên giao diện.
      secondsValue.textContent = padNumber(remainingSeconds);
    }

    /* ================================================================
       5. HIỆU ỨNG CHỮ ĐÁNH MÁY
       ================================================================ */

    // Hàm typeWish thêm từng ký tự của lời chúc vào phần tử typedWish.
    function typeWish() {
      // Nếu lời chúc đã bắt đầu chạy thì không tạo thêm một lượt đánh máy mới.
      if (typingHasStarted) {
        return;
      }

      // Đánh dấu rằng hiệu ứng đánh máy đã bắt đầu.
      typingHasStarted = true;

      // Xóa nội dung cũ để đảm bảo vùng lời chúc bắt đầu trống.
      typedWish.textContent = "";

      // Tạo phần tử span làm con trỏ nhấp nháy ở cuối dòng.
      const cursor = document.createElement("span");

      // Gán class CSS để con trỏ có hiệu ứng nhấp nháy.
      cursor.className = "typing-cursor";

      // Đặt aria-hidden để trình đọc màn hình không đọc con trỏ như nội dung.
      cursor.setAttribute("aria-hidden", "true");

      // Đưa con trỏ vào khung lời chúc.
      typedWish.appendChild(cursor);

      // Biến index cho biết ký tự tiếp theo cần đưa lên màn hình là ký tự thứ mấy.
      let index = 0;

      // Hàm gõ một ký tự rồi tự lên lịch cho ký tự tiếp theo.
      function typeNextCharacter() {
        // Nếu đã gõ hết chuỗi, xóa con trỏ nhấp nháy và kết thúc.
        if (index >= fullWishText.length) {
          cursor.remove();
          return;
        }

        // Lấy một ký tự tại vị trí index trong chuỗi lời chúc.
        const nextCharacter = fullWishText.charAt(index);

        // Chèn ký tự trước con trỏ để con trỏ luôn nằm ở cuối nội dung.
        cursor.before(document.createTextNode(nextCharacter));

        // Tăng index để lần tiếp theo lấy ký tự kế tiếp.
        index += 1;

        // Ký tự xuống dòng hoặc dấu câu được nghỉ lâu hơn một chút để nhịp đọc tự nhiên.
        const isPauseCharacter = [".", ",", "!", "?", "\n", "—"].includes(nextCharacter);

        // Nếu là dấu câu hoặc xuống dòng, chờ lâu hơn; ký tự bình thường chờ ngắn hơn.
        const nextDelay = prefersReducedMotion ? 1 : (isPauseCharacter ? 190 : 27);

        // Đặt lịch gọi lại chính hàm này sau khoảng thời gian đã chọn.
        window.setTimeout(typeNextCharacter, nextDelay);
      }

      // Bắt đầu gõ ký tự đầu tiên.
      typeNextCharacter();
    }

    /* ================================================================
       6. CANVAS PHÁO HOA
       ================================================================ */

    // Hàm resizeFireworksCanvas đồng bộ kích thước vùng vẽ với kích thước màn hình.
    function resizeFireworksCanvas() {
      // Lấy tỷ lệ điểm ảnh của thiết bị và giới hạn tối đa 1.5 để giảm tải cho điện thoại.
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      // Đặt chiều rộng thật của canvas theo số điểm ảnh vật lý.
      fireworksCanvas.width = Math.floor(window.innerWidth * pixelRatio);

      // Đặt chiều cao thật của canvas theo số điểm ảnh vật lý.
      fireworksCanvas.height = Math.floor(window.innerHeight * pixelRatio);

      // Đặt hệ tọa độ để JavaScript tiếp tục vẽ bằng đơn vị pixel CSS thông thường.
      canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    // Hàm randomBetween trả về một số ngẫu nhiên nằm trong khoảng min đến max.
    function randomBetween(min, max) {
      return Math.random() * (max - min) + min;
    }

    // Hàm createFirework tạo một cụm hạt pháo hoa tại vị trí ngẫu nhiên trên màn hình.
    function createFirework() {
      // Không tạo thêm pháo hoa nếu hiệu ứng đã dừng.
      if (!fireworksAreRunning) {
        return;
      }

      // Chọn vị trí nổ theo chiều ngang, chừa khoảng an toàn ở hai bên.
      const burstX = randomBetween(window.innerWidth * 0.12, window.innerWidth * 0.88);

      // Chọn vị trí nổ theo chiều dọc, ưu tiên nửa trên màn hình.
      const burstY = randomBetween(window.innerHeight * 0.12, window.innerHeight * 0.56);

      // Chọn số hạt vừa phải để hiệu ứng nhẹ trên thiết bị di động.
      const particleCount = prefersReducedMotion ? 18 : 42;

      // Chọn màu từ bảng màu pastel hồng, trắng, vàng nhạt và tím nhẹ.
      const colorChoices = ["#ff9fc5", "#ffd2e4", "#ffffff", "#f4a8d0", "#ffe7a8", "#d9b7f2"];

      // Chọn một màu cho toàn bộ cụm pháo hoa hiện tại.
      const burstColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];

      // Tạo từng hạt và thêm chúng vào mảng fireworkParticles.
      for (let particleIndex = 0; particleIndex < particleCount; particleIndex += 1) {
        // Tính góc bay để các hạt tỏa đều quanh tâm nổ.
        const angle = (Math.PI * 2 * particleIndex) / particleCount + randomBetween(-0.06, 0.06);

        // Tạo vận tốc ban đầu ngẫu nhiên để cụm pháo hoa tự nhiên hơn.
        const speed = randomBetween(1.1, 3.2);

        // Thêm một hạt pháo hoa mới vào mảng.
        fireworkParticles.push({
          x: burstX, // Tọa độ ngang ban đầu của hạt.
          y: burstY, // Tọa độ dọc ban đầu của hạt.
          vx: Math.cos(angle) * speed, // Vận tốc ngang được tính từ góc bay.
          vy: Math.sin(angle) * speed, // Vận tốc dọc được tính từ góc bay.
          alpha: 1, // Độ rõ ban đầu của hạt, 1 nghĩa là rõ hoàn toàn.
          decay: randomBetween(0.012, 0.022), // Tốc độ mờ dần của từng hạt.
          radius: randomBetween(1.2, 2.5), // Bán kính hạt pháo hoa.
          color: burstColor // Màu đã chọn cho cụm pháo hoa.
        });
      }
    }

    // Hàm drawFireworksFrame cập nhật vị trí và vẽ lại toàn bộ hạt pháo hoa qua từng khung hình.
    function drawFireworksFrame() {
      // Nếu pháo hoa đã dừng thì xóa canvas và kết thúc vòng lặp.
      if (!fireworksAreRunning) {
        canvasContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
        fireworksAnimationId = null;
        return;
      }

      // Chọn chế độ destination-out để làm mờ vệt cũ mà không phủ màu lên nội dung trang.
      canvasContext.globalCompositeOperation = "destination-out";

      // Dùng một lớp xóa trong suốt nhẹ trên toàn canvas để các vệt pháo hoa cũ mờ dần.
      canvasContext.fillStyle = "rgba(0, 0, 0, 0.16)";
      canvasContext.fillRect(0, 0, window.innerWidth, window.innerHeight);

      // Trở về chế độ tô bình thường trước khi vẽ các hạt mới.
      canvasContext.globalCompositeOperation = "source-over";

      // Duyệt ngược mảng để có thể xóa hạt đã hết hiệu lực mà không bỏ sót phần tử.
      for (let particleIndex = fireworkParticles.length - 1; particleIndex >= 0; particleIndex -= 1) {
        // Lấy hạt hiện tại từ mảng.
        const particle = fireworkParticles[particleIndex];

        // Cập nhật vị trí ngang theo vận tốc ngang.
        particle.x += particle.vx;

        // Cập nhật vị trí dọc theo vận tốc dọc.
        particle.y += particle.vy;

        // Giảm vận tốc dọc một chút để mô phỏng trọng lực kéo hạt xuống.
        particle.vy += 0.025;

        // Giảm vận tốc ngang nhẹ để hạt chậm dần.
        particle.vx *= 0.992;

        // Giảm độ trong suốt để hạt từ từ biến mất.
        particle.alpha -= particle.decay;

        // Nếu hạt đã gần như trong suốt, xóa hạt khỏi mảng.
        if (particle.alpha <= 0) {
          fireworkParticles.splice(particleIndex, 1);
          continue;
        }

        // Lưu trạng thái canvas trước khi thay đổi độ trong suốt.
        canvasContext.save();

        // Đặt độ trong suốt của hạt hiện tại.
        canvasContext.globalAlpha = Math.max(0, particle.alpha);

        // Đặt màu tô cho hạt.
        canvasContext.fillStyle = particle.color;

        // Bắt đầu vẽ một hình tròn mới.
        canvasContext.beginPath();

        // Vẽ hạt hình tròn ở vị trí hiện tại với bán kính của hạt.
        canvasContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

        // Tô màu hình tròn vừa vẽ.
        canvasContext.fill();

        // Khôi phục trạng thái canvas để độ trong suốt không ảnh hưởng hạt tiếp theo.
        canvasContext.restore();
      }

      // Yêu cầu trình duyệt gọi lại hàm này ở khung hình tiếp theo.
      fireworksAnimationId = window.requestAnimationFrame(drawFireworksFrame);
    }

    // Hàm startFireworks khởi chạy pháo hoa và tạo các đợt nổ trong một khoảng thời gian ngắn.
    function startFireworks() {
      // Nếu người xem chọn giảm chuyển động, vẫn tạo pháo hoa nhưng giảm mật độ và thời lượng.
      const displayDuration = prefersReducedMotion ? 3500 : 11500;

      // Đánh dấu hiệu ứng đang chạy.
      fireworksAreRunning = true;

      // Xóa các hạt cũ để bắt đầu phần trình diễn mới sạch sẽ.
      fireworkParticles = [];

      // Đồng bộ kích thước canvas với màn hình hiện tại.
      resizeFireworksCanvas();

      // Tạo ngay hai cụm pháo hoa để hiệu ứng không bị trễ ở lần đầu.
      createFirework();
      createFirework();

      // Nếu chưa có vòng lặp vẽ, bắt đầu vòng lặp bằng requestAnimationFrame.
      if (fireworksAnimationId === null) {
        fireworksAnimationId = window.requestAnimationFrame(drawFireworksFrame);
      }

      // Tạo thêm pháo hoa theo chu kỳ; thiết bị giảm chuyển động sẽ có khoảng cách lâu hơn.
      fireworksIntervalId = window.setInterval(createFirework, prefersReducedMotion ? 1100 : 620);

      // Đặt lịch dừng phần trình diễn khi hết thời lượng.
      fireworksStopTimerId = window.setTimeout(stopFireworks, displayDuration);
    }

    // Hàm stopFireworks dừng các bộ hẹn giờ và xóa phần vẽ còn lại.
    function stopFireworks() {
      // Đánh dấu pháo hoa đã dừng để vòng lặp vẽ tự kết thúc.
      fireworksAreRunning = false;

      // Dừng bộ hẹn giờ tạo các đợt pháo hoa mới nếu nó đang tồn tại.
      if (fireworksIntervalId !== null) {
        window.clearInterval(fireworksIntervalId);
        fireworksIntervalId = null;
      }

      // Dừng bộ hẹn giờ kết thúc nếu nó vẫn còn được lưu.
      if (fireworksStopTimerId !== null) {
        window.clearTimeout(fireworksStopTimerId);
        fireworksStopTimerId = null;
      }

      // Xóa danh sách hạt để giải phóng bộ nhớ.
      fireworkParticles = [];

      // Xóa toàn bộ hình ảnh còn lại trên canvas.
      canvasContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    /* ================================================================
       7. KÍCH HOẠT KHOẢNH KHẮC NĂM MỚI
       ================================================================ */

    // Hàm startCelebration chỉ chạy một lần, dù được gọi từ nhiều tình huống khác nhau.
    function startCelebration() {
      // Nếu lời chúc đã được kích hoạt trước đó thì không làm lại.
      if (celebrationHasStarted) {
        return;
      }

      // Ghi nhận trạng thái đã bắt đầu chúc mừng.
      celebrationHasStarted = true;

      // Dừng đồng hồ đếm ngược vì thời điểm mục tiêu đã đến.
      if (countdownTimerId !== null) {
        window.clearInterval(countdownTimerId);
        countdownTimerId = null;
      }

      // Ẩn bốn ô đồng hồ vì không còn thời gian để đếm.
      countdownGrid.hidden = true;

      // Hiện dòng thông báo cho biết năm mới đã đến.
      countdownDone.hidden = false;

      // Hiện khu vực tiêu đề và lời chúc.
      celebrationSection.hidden = false;

      // Ở trạng thái hiện tại, cuộn tới phần lời chúc để người xem không bỏ lỡ nội dung.
      window.setTimeout(() => {
        celebrationSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }, 250);

      // Bắt đầu phần trình diễn pháo hoa bằng canvas.
      startFireworks();

      // Chờ một chút rồi bắt đầu hiệu ứng đánh máy để người xem kịp nhìn tiêu đề.
      window.setTimeout(typeWish, prefersReducedMotion ? 100 : 900);
    }

    /* ================================================================
       8. MỞ PHONG BÌ VÀ BẮT ĐẦU ĐẾM NGƯỢC
       ================================================================ */

    // Hàm openLetter xử lý hành động chạm/nhấn vào phong bì.
    function openLetter() {
      // Nếu phong bì đã mở thì không chạy lại toàn bộ logic.
      if (envelopeHasOpened) {
        return;
      }

      // Ghi nhận rằng phong bì đã mở.
      envelopeHasOpened = true;

      // Thêm class is-open để CSS chạy hoạt ảnh lật nắp và trượt lá thư.
      openEnvelopeButton.classList.add("is-open");

      // Cập nhật trạng thái mở của nút cho trình đọc màn hình.
      openEnvelopeButton.setAttribute("aria-expanded", "true");

      // Đổi dòng hướng dẫn thành thông báo phong bì đã được mở.
      envelopeHint.textContent = "Thư đã mở · Chúc em một năm mới thật vui ♥";

      // Bỏ thuộc tính hidden để hiện phần nội dung còn lại của trang.
      experience.hidden = false;

      // Nếu màn hình nhỏ, đợi hiệu ứng phong bì một chút rồi cuộn xuống đồng hồ.
      window.setTimeout(() => {
        countdownSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }, 550);

      // Cập nhật đồng hồ ngay lập tức để không phải chờ đến lần chạy đầu tiên của bộ hẹn giờ.
      updateCountdown();

      // Nếu năm mới chưa đến, cứ mỗi giây cập nhật đồng hồ một lần.
      if (!celebrationHasStarted) {
        countdownTimerId = window.setInterval(updateCountdown, 1000);
      }
    }

    /* ================================================================
       9. KHU VỰC ẢNH KỶ NIỆM — XỬ LÝ TRƯỜNG HỢP THIẾU ẢNH
       ================================================================ */

    // Lấy tất cả thẻ ảnh nằm trong khu vực kỷ niệm.
    const memoryImages = document.querySelectorAll(".memory-photo img");

    // Duyệt từng ảnh để kiểm tra tải thành công hay thất bại.
    memoryImages.forEach((imageElement) => {
      // Tìm phần thông báo dự phòng nằm cạnh ảnh hiện tại.
      const fallbackElement = imageElement.nextElementSibling;

      // Hàm này sẽ ẩn thông báo dự phòng khi ảnh đã tải thành công.
      function hideFallbackWhenImageLoads() {
        if (fallbackElement) {
          fallbackElement.hidden = true;
        }
      }

      // Hàm này hiện thông báo dự phòng nếu ảnh bị thiếu hoặc tên file không đúng.
      function showFallbackWhenImageFails() {
        imageElement.hidden = true;
        if (fallbackElement) {
          fallbackElement.hidden = false;
        }
      }

      // Gắn sự kiện load: được gọi khi trình duyệt tải ảnh thành công.
      imageElement.addEventListener("load", hideFallbackWhenImageLoads);

      // Gắn sự kiện error: được gọi khi không thể tải ảnh.
      imageElement.addEventListener("error", showFallbackWhenImageFails);

      // Nếu ảnh đã nằm sẵn trong bộ nhớ đệm và tải xong trước khi gắn sự kiện, kiểm tra thuộc tính complete.
      if (imageElement.complete) {
        // naturalWidth lớn hơn 0 nghĩa là ảnh có dữ liệu hợp lệ.
        if (imageElement.naturalWidth > 0) {
          hideFallbackWhenImageLoads();
        } else {
          showFallbackWhenImageFails();
        }
      }
    });

    /* ================================================================
       10. NÚT BẤT NGỜ — TẠO TRÁI TIM BAY VÀ HIỆN LỜI NHẮN
       ================================================================ */

    // Hàm createFlyingHearts tạo nhiều trái tim bay lên từ các vị trí khác nhau.
    function createFlyingHearts() {
      // Bảng màu dùng cho các trái tim.
      const heartColors = ["#ed78a8", "#f39abd", "#d96e9b", "#ffbfd8", "#c987d6"];

      // Số lượng trái tim được tạo; giữ ở mức vừa phải để hoạt động mượt trên điện thoại.
      const heartCount = prefersReducedMotion ? 7 : 18;

      // Lặp để tạo từng trái tim.
      for (let heartIndex = 0; heartIndex < heartCount; heartIndex += 1) {
        // Tạo một phần tử span mới để hiển thị ký tự trái tim.
        const heartElement = document.createElement("span");

        // Gán class để CSS áp dụng hoạt ảnh bay lên.
        heartElement.className = "flying-heart";

        // Chọn ngẫu nhiên một trong hai ký tự trái tim.
        heartElement.textContent = Math.random() > 0.5 ? "♥" : "♡";

        // Đặt vị trí ngang ngẫu nhiên theo phần trăm chiều rộng màn hình.
        heartElement.style.setProperty("--heart-left", `${randomBetween(8, 92)}vw`);

        // Chọn một màu trái tim ngẫu nhiên trong bảng màu.
        heartElement.style.setProperty("--heart-color", heartColors[Math.floor(Math.random() * heartColors.length)]);

        // Chọn kích thước trái tim từ 18 đến 34 pixel.
        heartElement.style.setProperty("--heart-size", `${randomBetween(18, 34)}px`);

        // Chọn thời gian bay từ 2,8 đến 4,3 giây.
        heartElement.style.setProperty("--heart-duration", `${randomBetween(2.8, 4.3)}s`);

        // Chọn độ lệch ngang khi bay để các trái tim không bay thành một đường thẳng.
        heartElement.style.setProperty("--heart-drift", `${randomBetween(-90, 90)}px`);

        // Chọn góc xoay cuối cùng cho trái tim.
        heartElement.style.setProperty("--heart-rotation", `${randomBetween(-35, 35)}deg`);

        // Thêm trái tim vào body để nó nằm độc lập với bố cục nội dung.
        document.body.appendChild(heartElement);

        // Xóa phần tử khỏi trang khi hoạt ảnh kết thúc để tránh tích lũy phần tử không cần thiết.
        window.setTimeout(() => {
          heartElement.remove();
        }, 4700);
      }
    }

    // Hàm revealSurprise hiện lời nhắn riêng và chạy hiệu ứng trái tim.
    function revealSurprise() {
      // Nếu câu nhắn đã hiện, không tạo thêm nhiều lượt trái tim khi bấm lại.
      if (!secretMessage.hidden) {
        createFlyingHearts();
        return;
      }

      // Đưa câu nhắn riêng vào phần tử p.
      secretMessage.textContent = privateMessage;

      // Bỏ hidden để câu nhắn xuất hiện.
      secretMessage.hidden = false;

      // Đổi nội dung nút để người xem biết món quà đã được mở.
      surpriseButton.querySelector("span:last-child").textContent = "Đã gửi một điều nhỏ ♥";

      // Tạo hiệu ứng trái tim bay lên.
      createFlyingHearts();
    }

    /* ================================================================
       11. NÚT NHẠC — CHỈ PHÁT KHI NGƯỜI XEM CHỦ ĐỘNG BẤM
       ================================================================ */

    // Hàm updateMusicButton đổi chữ và biểu tượng theo trạng thái phát nhạc.
    function updateMusicButton() {
      // Nếu nhạc đang phát thì cập nhật nút sang trạng thái đang bật.
      if (musicIsPlaying) {
        musicIcon.textContent = "♫";
        musicLabel.textContent = "Tắt nhạc";
        musicToggleButton.classList.add("is-playing");
        musicToggleButton.setAttribute("aria-pressed", "true");
        musicToggleButton.setAttribute("aria-label", "Tắt nhạc nền");
      } else {
        // Nếu nhạc không phát thì hiển thị trạng thái có thể bật nhạc.
        musicIcon.textContent = "♪";
        musicLabel.textContent = "Bật nhạc";
        musicToggleButton.classList.remove("is-playing");
        musicToggleButton.setAttribute("aria-pressed", "false");
        musicToggleButton.setAttribute("aria-label", "Bật nhạc nền");
      }
    }
    
    // Hàm toggleMusic bật hoặc tắt nhạc dựa trên trạng thái hiện tại.
    async function toggleMusic() {
      // Ghi nhận người xem đã có thao tác chủ động trên trang.
      viewerHasInteracted = true;

      // Nếu nhạc đang phát, yêu cầu audio tạm dừng.
      if (musicIsPlaying) {
        backgroundMusic.pause();
        musicIsPlaying = false;
        updateMusicButton();
        return;
      }

      // Nếu nhạc chưa phát, thử phát file nhac.mp3.
      try {
        // play() trả về Promise; trình duyệt có thể từ chối nếu tệp không tồn tại hoặc không hợp lệ.
        await backgroundMusic.play();

        // Chỉ đánh dấu đang phát sau khi trình duyệt chấp nhận lệnh play().
        musicIsPlaying = true;

        // Cập nhật nội dung nút theo trạng thái mới.
        updateMusicButton();
      } catch (error) {
        // Nếu không phát được, giữ trạng thái nút là chưa phát.
        musicIsPlaying = false;

        // Cập nhật nút trở về trạng thái ban đầu.
        updateMusicButton();

        // Thông báo ngắn để người xem biết cần kiểm tra tệp nhạc.
        musicLabel.textContent = "Kiểm tra nhac.mp3";

        // In thông tin lỗi ra Console để người chỉnh sửa có thể kiểm tra khi cần.
        console.warn("Không thể phát nhạc. Hãy kiểm tra file nhac.mp3 và đường dẫn.", error);
      }
    }

    /* ================================================================
       12. GẮN SỰ KIỆN CHO CÁC NÚT VÀ CỬA SỔ TRÌNH DUYỆT
       ================================================================ */

    // Sự kiện click chạy openLetter khi người xem chạm hoặc nhấn nút phong bì.
    openEnvelopeButton.addEventListener("click", openLetter);

    // Sự kiện click chạy revealSurprise khi người xem nhấn nút bất ngờ.
    surpriseButton.addEventListener("click", revealSurprise);

    // Sự kiện click chạy toggleMusic khi người xem nhấn nút nhạc.
    musicToggleButton.addEventListener("click", toggleMusic);

    // Sự kiện pointerdown ghi nhận thao tác chạm/nhấn đầu tiên trên toàn trang.
    // Sự kiện này KHÔNG tự phát nhạc; người xem vẫn phải nhấn nút Bật nhạc.
    document.addEventListener("pointerdown", () => {
      viewerHasInteracted = true;
    }, { once: true, passive: true });

    // Sự kiện resize cập nhật lại canvas khi người xem xoay điện thoại hoặc đổi kích thước cửa sổ.
    window.addEventListener("resize", resizeFireworksCanvas, { passive: true });

    // Sự kiện error của audio chạy nếu file nhac.mp3 không tồn tại hoặc không đọc được.
    backgroundMusic.addEventListener("error", () => {
      // Chỉ đổi dòng trạng thái nếu nhạc chưa phát.
      if (!musicIsPlaying) {
        musicLabel.textContent = "Thêm file nhac.mp3";
      }
    });

    // Sự kiện ended là dự phòng; với loop, trình duyệt thường tự phát lại nên sự kiện này ít khi cần.
    backgroundMusic.addEventListener("ended", () => {
      musicIsPlaying = false;
      updateMusicButton();
    });

    /* ================================================================
       13. KHỞI TẠO TRANG
       ================================================================ */

    // Đồng bộ kích thước canvas ngay khi tải trang để sẵn sàng cho phần pháo hoa.
    resizeFireworksCanvas();

    // Đảm bảo nút nhạc bắt đầu ở trạng thái tắt.
    updateMusicButton();

    // Ghi nhận tên người nhận trong một thuộc tính dữ liệu để dễ kiểm tra/chỉnh sửa khi cần.
    // Nội dung hiển thị chính đã được viết trong HTML và lời chúc ở biến fullWishText.
    document.body.dataset.recipient = recipientName;

    // Ghi nhận tên người gửi trong một thuộc tính dữ liệu.
    document.body.dataset.sender = senderName;

    // Không gọi updateCountdown ở đây vì đồng hồ chỉ bắt đầu sau khi người xem mở phong bì.
    // Khi mở phong bì, openLetter() sẽ gọi updateCountdown() ngay lập tức.
