import React, { useState } from "react";
import "./styles.css";

const ONE =
  "https://images.pexels.com/photos/2249528/pexels-photo-2249528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const TWO =
  "https://images.pexels.com/photos/1061141/pexels-photo-1061141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const THREE =
  "https://images.pexels.com/photos/2249530/pexels-photo-2249530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FOUR =
  "https://images.pexels.com/photos/1061139/pexels-photo-1061139.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FIVE =
  "https://images.pexels.com/photos/1010973/pexels-photo-1010973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const SIX =
  "https://images.pexels.com/photos/4772874/pexels-photo-4772874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

const imageList = [
  { id: 1, url: ONE },
  { id: 2, url: TWO },
  { id: 3, url: THREE },
  { id: 4, url: FOUR },
  { id: 5, url: FIVE },
  { id: 6, url: SIX },
];

const Captcha = () => {
  const [modal, setModal] = useState(false);
  const [number, setNumber] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckboxChange = (e) => {
    const checked = e.target.checked;

    // if (checked) {
    //   setIsChecked(false);
    //   startCaptcha();
    if (checked) {
      setIsLoading(true);
      setIsChecked(false);

      setTimeout(() => {
        startCaptcha();
        setIsLoading(false);
      }, 1000);
    }
  };

  const startCaptcha = () => {
    const random = Math.floor(Math.random() * 6) + 1;
    setNumber(random);
    setModal(true);
  };

  const handleClick = (id) => {
    if (id === number) {
      alert("DOĞRULAMA BAŞARILI");
      setModal(false);
      setNumber(null);
      setIsChecked(true);
    } else {
      alert("TEKRAR DENEYİNİZ");
    }
  };

  return (
    <div>
      <div className={`blur-text ${isChecked ? "visible" : "blurred"}`}>
        <p className="info">
          CAPTCHA (İnsan ve Bilgisayar Ayrımı Amaçlı Tam Otomatik Genel Turing
          Testi), sorgulama-yanıt doğrulaması olarak bilinen bir güvenlik
          önlemidir. CAPTCHA spam ve şifre çözme koruması sağlanmasına yardımcı
          olur. Bunun için sizden basit bir testi yanıtlamanızı isteyerek şifre
          korumalı bir hesaba girmeye çalışan bir bilgisayar değil insan
          olduğunuzu kanıtlamanızı sağlar. CAPTCHA testleri, deforme edilmiş bir
          resim şeklinde görünen rastgele oluşturulmuş harf ve/veya rakam dizisi
          ile bir metin kutusu olmak üzere iki temel parçadan oluşur. Bir testi
          geçmek ve insan olduğunuzu kanıtlamak için yönergeleri takip etmeniz
          yeterlidir{""}
        </p>
      </div>
      {!isChecked && (
        <p className="inf">
          Bu içeriği görüntülemek için insan olduğunuzu doğrulayın
        </p>
      )}
      <div className="cap-box">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
          disabled={isLoading}
        />
        <p>Ben Robot Değilim</p>
        {isLoading && <div className="spinner"></div>}
        <img
          className="logo"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/RecaptchaLogo.svg/80px-RecaptchaLogo.svg.png"
        />
      </div>
      {/* <button onClick={startCaptcha}>Ben Robot Değilim</button> */}

      {modal && (
        <div className="modal">
          <div className="modal-content">
            <p>{number} numarasını seçin :</p>
            <div className="image-box">
              {imageList.map((img) => (
                <img
                  key={img.id}
                  src={img.url}
                  alt={`Image ${img.id}`}
                  onClick={() => handleClick(img.id)}
                  className="image-container"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  return <Captcha />;
}

export default App;
