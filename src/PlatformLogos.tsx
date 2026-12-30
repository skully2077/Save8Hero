import imgAmazon from './assets/64d4a1bd59cae898.svg'
import imgBlinkit from './assets/1779e29ffdc1310e.svg'
import imgFlipkartGroup from './assets/44f62933c3516e88.svg'
import imgFlipkartMask from './assets/69f80cd28cad20ef.svg'
import imgFlipkartMaskedGroup from './assets/fb19ce465493feea.svg'
import imgFlipkartVector from './assets/43106f21429fbfc5.svg'
import imgFlipkartVector1 from './assets/7e34bc24d7ee1bfd.svg'
import imgFlipkartVector2 from './assets/c471d3c742965b38.svg'
import imgFlipkartVector3 from './assets/4c442a1d862290de.svg'
import imgFlipkartVector4 from './assets/242628e306d4bc4c.svg'
import imgFlipkartVector5 from './assets/ae9e5c94057efde8.svg'
import imgFlipkartVector6 from './assets/dbc29f083102c938.svg'
import imgFlipkartVector7 from './assets/661d7d837e845469.svg'
import imgFlipkartVector8 from './assets/7050ce64b1afb47c.svg'
import imgFlipkartVector9 from './assets/efebd2cd635acaac.svg'
import imgFlipkartVector10 from './assets/31a1037a094b1f24.svg'
import imgFlipkartVector11 from './assets/193405d65f50a1ef.svg'
import imgFlipkartVector12 from './assets/fd3db1fd0c9cd4e6.svg'
import imgJioMart from './assets/21352009f19d11a3.svg'
import imgJioMartMask from './assets/dce8e73bedbffd36.svg'
import imgMyntra from './assets/23ec6bd1f5eebc1a.png'
import imgPepperfry from './assets/577e7f039893e445.svg'
import imgPharmEasyFull from './assets/9a7081f2f33eb470.svg'
import imgPlatformEight from './assets/3eb5e223739b3973.svg'
import imgPlatformNine from './assets/380524bdb9e64a2a.svg'
import imgPlatformSix from './assets/ec65c0656074eca4.svg'
import imgZepto from './assets/735c07deae9cd77b.svg'
import imgZeptoMask from './assets/181deb521e19ebc0.svg'

function FlipkartLogo() {
  return (
    <div className="platform-icon-box platform-icon-flipkart">
      <div className="fk-root">
        <div className="fk-layer fk-v0">
          <img alt="" className="asset-fill" src={imgFlipkartVector} width="22.057" height="18.2926" />
        </div>
        <div className="fk-layer fk-v1">
          <div className="fk-bleed-v1">
            <img alt="" className="asset-fill" src={imgFlipkartVector1} width="22.0692" height="3.73498" />
          </div>
        </div>
        <div className="fk-layer fk-v2">
          <img alt="" className="asset-fill" src={imgFlipkartVector2} width="18.8365" height="1.3935" />
        </div>
        <div className="fk-layer fk-v3">
          <div className="fk-bleed-v3">
            <img alt="" className="asset-fill" src={imgFlipkartVector3} width="10.3049" height="1.16919" />
          </div>
        </div>
        <div className="fk-layer fk-v4">
          <div className="fk-bleed-v4">
            <img alt="" className="asset-fill" src={imgFlipkartVector4} width="21.9943" height="2.00659" />
          </div>
        </div>
        <div className="fk-layer fk-v5">
          <img alt="" className="asset-fill" src={imgFlipkartVector5} width="21.9996" height="3.40085" />
        </div>
        <div className="fk-layer fk-v6">
          <div className="fk-bleed-v6">
            <img alt="" className="asset-fill" src={imgFlipkartVector6} width="0.644102" height="0.886893" />
          </div>
        </div>
        <div className="fk-layer fk-v7">
          <div className="fk-bleed-v7">
            <img alt="" className="asset-fill" src={imgFlipkartVector7} width="0.644111" height="0.886219" />
          </div>
        </div>
        <div className="fk-layer fk-v8">
          <img alt="" className="asset-fill" src={imgFlipkartVector8} width="8.91221" height="3.48851" />
        </div>
        <div className="fk-layer fk-v9">
          <img alt="" className="asset-fill" src={imgFlipkartVector9} width="14.3432" height="7.27432" />
        </div>
        <div className="fk-layer fk-v10">
          <img alt="" className="asset-fill" src={imgFlipkartVector10} width="18.5803" height="13.1577" />
        </div>
        <div className="fk-layer fk-v11">
          <img alt="" className="asset-fill" src={imgFlipkartVector11} width="7.53873" height="6.45046" />
        </div>
        <div className="fk-layer fk-v12">
          <img alt="" className="asset-fill" src={imgFlipkartVector12} width="10.1284" height="4.76897" />
        </div>
        <div
          className="fk-masked-group"
          style={{
            WebkitMaskImage: `url("${imgFlipkartMask}")`,
            maskImage: `url("${imgFlipkartMask}")`,
          }}
        >
          <div className="fk-bleed-mg">
            <img alt="" className="asset-fill" src={imgFlipkartMaskedGroup} width="10.6744" height="5.23953" />
          </div>
        </div>
        <div className="fk-layer fk-wordmark">
          <img alt="" className="asset-fill" src={imgFlipkartGroup} width="53.8029" height="14.4967" />
        </div>
      </div>
    </div>
  )
}

function ZeptoLogo() {
  return (
    <div className="platform-icon-box platform-icon-zepto">
      <div
        className="zepto-masked"
        style={{
          WebkitMaskImage: `url("${imgZeptoMask}")`,
          maskImage: `url("${imgZeptoMask}")`,
        }}
      >
        <img alt="" className="asset-fill" src={imgZepto} width="66.001" height="21.5035" />
      </div>
    </div>
  )
}

function JioMartLogo() {
  return (
    <div className="platform-icon-box platform-icon-jiomart">
      <div
        className="jiomart-masked"
        style={{
          WebkitMaskImage: `url("${imgJioMartMask}")`,
          maskImage: `url("${imgJioMartMask}")`,
        }}
      >
        <img alt="" className="asset-fill" src={imgJioMart} width="24" height="24" />
      </div>
    </div>
  )
}

export function PlatformMarquee() {
  return (
    <div className="platforms-viewport">
      <ul className="platforms-track" aria-label="Supported shopping platforms">
        {/* Starts at -17.8px inside viewport, matching Figma 96:104 */}
        <li className="platform-item platform-item--pepperfry" aria-label="Pepperfry">
          <img alt="Pepperfry" className="platform-img-59" src={imgPepperfry} width="59" height="22" />
        </li>

        {/* Figma 96:220 — full PharmEasy wordmark SVG */}
        <li className="platform-item platform-item--pharmeasy" aria-label="PharmEasy">
          <img
            alt="PharmEasy"
            className="platform-img-pharmeasy"
            src={imgPharmEasyFull}
            width="83.931"
            height="22.746"
          />
        </li>

        {/* Figma 96:225 — Amazon */}
        <li className="platform-item platform-item--amazon" aria-label="Amazon">
          <img alt="Amazon" className="platform-img-59" src={imgAmazon} width="59" height="22" />
        </li>

        {/* Figma 96:237 — Flipkart */}
        <li className="platform-item platform-item--flipkart" aria-label="Flipkart">
          <FlipkartLogo />
        </li>

        {/* Figma 96:261 — Myntra */}
        <li className="platform-item platform-item--myntra" aria-label="Myntra">
          <img alt="Myntra" className="platform-img-50" src={imgMyntra} width="50" height="22" />
        </li>

        {/* Figma 96:266 — Blinkit */}
        <li className="platform-item platform-item--blinkit">
          <img alt="" className="platform-img-24" src={imgBlinkit} width="24" height="24" />
          <span className="platform-label">Blinkit</span>
        </li>

        {/* Figma 96:282 — Zepto */}
        <li className="platform-item platform-item--zepto" aria-label="Zepto">
          <ZeptoLogo />
        </li>

        {/* Figma 96:291 — Nykaa */}
        <li className="platform-item platform-item--six" aria-label="Nykaa">
          <img alt="Nykaa" className="platform-img-66" src={imgPlatformSix} width="66" height="22" />
        </li>

        {/* Figma 96:296 — JioMart */}
        <li className="platform-item platform-item--jiomart">
          <JioMartLogo />
          <span className="platform-label">JioMart</span>
        </li>

        {/* Trailing platforms matching Figma 96:308 & 96:316 */}
        <li className="platform-item platform-item--eight" aria-hidden="true">
          <div className="platform-icon-box platform-icon-eight">
            <div className="eight-mark">
              <img alt="" className="asset-fill" src={imgPlatformEight} width="69.9925" height="20.3356" />
            </div>
          </div>
        </li>
        <li className="platform-item platform-item--nine" aria-hidden="true">
          <img alt="" className="platform-img-61" src={imgPlatformNine} width="61" height="22" />
        </li>
      </ul>
    </div>
  )
}
