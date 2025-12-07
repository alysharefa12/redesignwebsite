import { useState } from 'react';
import svgPaths from './imports/svg-jvlte0wrln';
import imgImage1 from 'figma:asset/1dd874593cca8aab076580806494e25f939a8a43.png';
import imgImage3 from 'figma:asset/09e2f7b4d5a9172cd469c9869167dc7549417135.png';
import imgImage4 from 'figma:asset/98abe5c60fc220ccbf5ae4ca33960337f6e6ab1f.png';
import imgImage8 from 'figma:asset/f7cbdb943575b179a278ff7a09da85007b9e641f.png';
import imgImage7 from 'figma:asset/22f96d4c8b4189d7b8cd07d57bf02051444c9690.png';
import imgImage6 from 'figma:asset/5586364f28d31f398218eca7d16b8fc0e144b46a.png';
import imgImage10 from 'figma:asset/9d8c83974bbee0d5d9fc73c324dc2c395c3b6e17.png';
import imgImage11 from 'figma:asset/f764538ba1c26d772c5e4a0b660a8c765e589e95.png';
import imgRectangle7 from 'figma:asset/8e73321acf234b4bf09ad03ded299aca1bc111a1.png';
import imgRectangle8 from 'figma:asset/d8ce2c0be4b838f1e16f3fae01be234fe05881a0.png';
import { imgImage2, imgImage5, imgImage9 } from './imports/svg-prtxr';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [newsCarouselIndex, setNewsCarouselIndex] = useState(0);

  // Scroll to section handler
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Carousel handlers for "Mengenal Kedewan"
  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev >= 1 ? prev : prev + 1));
  };

  // News carousel handlers
  const handlePrevNews = () => {
    setNewsCarouselIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const handleNextNews = () => {
    setNewsCarouselIndex((prev) => (prev >= 1 ? prev : prev + 1));
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Main content wrapper */}
      <div className="relative w-[1440px] min-h-[3177px] mx-auto">
        <div className="bg-white relative size-full" data-name="ALYSHA REFA EKA SALSABILA_102062400148">
          {/* Hero Background Image */}
          <div id="home" className="absolute h-[898px] left-0 top-[-9px] w-[1460px]" data-name="image 1">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgImage1} />
              <div className="absolute bg-[rgba(31,23,23,0.61)] inset-0" />
            </div>
          </div>

          {/* Header Navigation */}
          <HeaderNavigation scrollToSection={scrollToSection} activeSection={activeSection} />

          {/* Hero Content */}
          <HeroContent />

          {/* Mengenal Kedewan Section */}
          <MengenalKedewanSection
            carouselIndex={carouselIndex}
            handlePrevSlide={handlePrevSlide}
            handleNextSlide={handleNextSlide}
          />

          {/* Berita Background */}
          <div className="absolute bg-[#504d19] h-[833px] left-0 top-[1772px] w-[1440px]" />

          {/* Berita Section */}
          <BeritaSection newsCarouselIndex={newsCarouselIndex} handlePrevNews={handlePrevNews} handleNextNews={handleNextNews} />

          {/* Footer */}
          <FooterSection />
        </div>
      </div>
    </div>
  );
}

// Logo Component with Full SVG Details (from Figma import)
function LogoComponent() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[63px]">
      <div className="h-[63.429px] relative shrink-0 w-[63px]" data-name="g1523">
        <div className="absolute inset-[-0.94%_-1%_-1%_-1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65 65">
            <g id="g1523">
              <path d={svgPaths.pa6acf00} fill="#FF0000" id="path27" />
              <path d={svgPaths.p22930b00} fill="white" id="path29" />
              <path d={svgPaths.p1e5a5c00} id="path31" stroke="black" strokeWidth="1.00157" />
            </g>
          </svg>
        </div>
      </div>
      <CrownComponent />
      <FlagComponent />
      <WaterComponent />
      <StarComponent />
      <CornComponent />
      <TreesComponent />
      <TextComponent />
    </div>
  );
}

// Crown Component
function CrownComponent() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="g1513">
      <div className="[grid-area:1_/_1] h-[15.571px] ml-0 mt-0 relative w-[59.093px]" data-name="g367">
        <div className="absolute inset-[-2.57%_-0.68%_-2.56%_-0.68%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 17">
            <g id="g367">
              <g id="g363">
                <path d={svgPaths.p2ced6580} fill="url(#paint0_linear_1_849)" id="path355" stroke="#A9A000" strokeLinejoin="round" strokeWidth="0.798167" />
                <path d={svgPaths.p234d1a00} fill="#C5BA00" id="path357" stroke="#A9A000" strokeLinejoin="round" strokeWidth="0.798167" />
                <path d={svgPaths.pdd74970} fill="url(#paint1_linear_1_849)" id="path359" stroke="#A9A000" strokeLinejoin="round" strokeWidth="0.798167" />
                <path d={svgPaths.p35a4e1b0} fill="#C5BA00" id="path361" stroke="#A9A000" strokeLinejoin="round" strokeWidth="0.798167" />
              </g>
              <path d={svgPaths.p1877e480} fill="#FFF212" id="path365" stroke="#A9A000" strokeLinejoin="round" strokeWidth="0.801897" />
            </g>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_849" x1="41.9384" x2="52.7796" y1="7.7552" y2="14.1772">
                <stop stopColor="#C5BA00" />
                <stop offset="1" stopColor="#FFF212" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_849" x1="17.9524" x2="7.11117" y1="7.7552" y2="14.1772">
                <stop stopColor="#C5BA00" />
                <stop offset="1" stopColor="#FFF212" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[8.436px] items-center justify-center ml-[16.66%] mt-[3.37%] relative w-[38.979px]">
        <div className="flex-none h-[7.391px] rotate-[1.554deg] skew-x-[359.4deg] w-[38.715px]">
          <div className="relative size-full" data-name="g381">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 8">
              <g id="g381">
                <path d={svgPaths.p3c491100} fill="black" id="path369" />
                <path d={svgPaths.p21ec4e00} fill="black" id="path371" />
                <path d={svgPaths.p6c5a300} fill="black" id="path373" />
                <path d={svgPaths.p33045b80} fill="black" id="path375" />
                <path d={svgPaths.p271b0e00} fill="black" id="path377" />
                <path d={svgPaths.p1fd03200} fill="black" id="path379" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// Flag Component
function FlagComponent() {
  return (
    <div className="absolute contents inset-[14.56%_33.51%_45.86%_33.5%]" data-name="g61">
      <div className="absolute inset-[47.24%_33.51%_45.86%_33.5%]" data-name="g43">
        <div className="absolute inset-[-9.18%_-2.41%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 7">
            <g id="g43">
              <path clipRule="evenodd" d={svgPaths.p3ffe26f0} fill="white" fillRule="evenodd" id="path33" opacity="0.998" stroke="black" strokeWidth="1.00157" />
              <path clipRule="evenodd" d={svgPaths.ped8fc00} fill="white" fillRule="evenodd" id="path35" opacity="0.998" stroke="black" strokeWidth="1.00157" />
              <path clipRule="evenodd" d={svgPaths.pb914e00} fill="white" fillRule="evenodd" id="path37" opacity="0.998" stroke="black" strokeWidth="1.00157" />
              <path clipRule="evenodd" d={svgPaths.p2bd99900} fill="white" fillRule="evenodd" id="path39" opacity="0.998" stroke="black" strokeWidth="1.00157" />
              <path clipRule="evenodd" d={svgPaths.p34310e00} fill="white" fillRule="evenodd" id="path41" opacity="0.998" stroke="black" strokeWidth="1.00157" />
            </g>
          </svg>
        </div>
      </div>
      <div className="absolute inset-[14.56%_43.31%_52.76%_43.31%]" data-name="g59">
        <div className="absolute inset-[-2.14%_-6.6%_-1.94%_-6.6%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 27">
            <g id="g59">
              <path d={svgPaths.p353d4600} fill="white" id="path45" stroke="black" strokeWidth="1.00157" />
              <g id="path47">
                <path d={svgPaths.p29aeae80} fill="white" />
                <path d={svgPaths.p2af9fb00} stroke="black" strokeWidth="1.00157" />
              </g>
              <g id="g55">
                <path clipRule="evenodd" d={svgPaths.p1084200} fill="white" fillRule="evenodd" id="path49" opacity="0.998" stroke="black" strokeWidth="1.00157" />
                <path clipRule="evenodd" d={svgPaths.p297e380} fill="white" fillRule="evenodd" id="path51" opacity="0.998" stroke="black" strokeWidth="1.00157" />
                <path clipRule="evenodd" d={svgPaths.p16df3b80} fill="white" fillRule="evenodd" id="path53" opacity="0.998" stroke="black" strokeWidth="1.00157" />
              </g>
              <path d={svgPaths.p223a6c00} fill="white" id="path57" stroke="black" strokeWidth="1.00157" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

// Water Component
function WaterComponent() {
  return (
    <div className="absolute contents inset-[54.14%_27.93%_35.31%_27.93%]" data-name="g1671">
      <div className="absolute inset-[54.14%_27.93%_35.31%_27.93%]" data-name="g73">
        <div className="absolute inset-[-6.14%_-3.67%_-8%_-3.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 10">
            <g id="g73">
              <path d={svgPaths.p22210700} fill="url(#paint0_linear_1_675)" id="path63" stroke="#00709A" strokeWidth="1.024" />
              <g id="g71">
                <path d={svgPaths.p2d12ce00} id="use65" stroke="#00709A" strokeWidth="1.02425" />
                <path d={svgPaths.p1178da80} id="use67" stroke="#00709A" strokeWidth="1.02425" />
                <path d={svgPaths.p26d679c0} id="path69" stroke="#00709A" strokeWidth="1.02425" />
              </g>
            </g>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_675" x1="14.9247" x2="14.9247" y1="8.84462" y2="0.406079">
                <stop stopColor="#0080AF" />
                <stop offset="1" stopColor="#00AFEF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

// Star Component
function StarComponent() {
  return (
    <div className="absolute inset-[3.48%_39.88%_83.43%_39.88%]" data-name="g81">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 11">
        <g id="g81">
          <path clipRule="evenodd" d={svgPaths.p13c36400} fill="#A9A000" fillRule="evenodd" id="path75" opacity="0.998" />
          <path clipRule="evenodd" d={svgPaths.p33011380} fill="#FFF212" fillRule="evenodd" id="path77" opacity="0.998" />
          <path clipRule="evenodd" d={svgPaths.p34808400} fill="#FFFCBF" fillRule="evenodd" id="path79" opacity="0.998" />
        </g>
      </svg>
    </div>
  );
}

// Corn Component (with all details)
function CornComponent() {
  return (
    <div className="absolute inset-[10.37%_35.55%_32.65%_13.58%]" data-name="g1663">
      <div className="absolute bottom-0 left-[-2.46%] right-0 top-[-2.3%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 47">
          <g id="g1663">
            <path d={svgPaths.p121cda80} fill="#A9A000" id="path83" />
            <path d={svgPaths.p2966f300} fill="#FFF212" id="path85" stroke="#A9A000" strokeWidth="1.00157" />
            <path d={svgPaths.pd64fb00} fill="#FFFCBF" id="path87" />
            <path d={svgPaths.p3c60b700} fill="#FFF212" id="path89" stroke="#A9A000" strokeWidth="1.00157" />
            <path d={svgPaths.p349f0c00} fill="#FFFCBF" id="path91" />
            <path d={svgPaths.p218d6340} fill="#FFF212" id="path93" stroke="#A9A000" strokeWidth="1.00157" />
            <path d={svgPaths.p3a1ac780} fill="#FFFCBF" id="path95" />
            <path d={svgPaths.p3f727780} fill="#FFF212" id="path97" stroke="#A9A000" strokeWidth="1.00157" />
            <path d={svgPaths.p246c9480} fill="#FFFCBF" id="path99" />
            <path d={svgPaths.p19c21600} fill="#FFF212" id="path101" stroke="#A9A000" strokeWidth="1.00157" />
            <path d={svgPaths.p209aa680} fill="#FFFCBF" id="path103" />
            <path d={svgPaths.p1086f400} fill="#FFF212" id="path105" stroke="#A9A000" strokeWidth="1.0696" />
            <path d={svgPaths.p1e17b280} fill="#FFFCBF" id="path107" />
            <g id="g113">
              <path d={svgPaths.pf68ac00} fill="#FFF212" id="path109" stroke="#A9A000" strokeWidth="1.12252" />
              <path d={svgPaths.p2f35ed00} fill="#FFF212" id="path111" stroke="#A9A000" strokeWidth="1.12252" />
            </g>
            <path d={svgPaths.p73099f0} fill="#FFFCBF" id="path115" />
            <path d={svgPaths.p3e34b200} fill="#FFF212" id="path117" stroke="#A9A000" strokeWidth="1.12252" />
            <path d={svgPaths.p2083a300} fill="#FFFCBF" id="path119" />
            <path d={svgPaths.p3f656b00} fill="#FFF212" id="path121" stroke="#A9A000" strokeWidth="1.12252" />
            <path d={svgPaths.p1f2c7a80} fill="#FFFCBF" id="path123" />
            <path d={svgPaths.pb80380} fill="#FFF212" id="path125" stroke="#A9A000" strokeWidth="1.12252" />
            <path d={svgPaths.p1db93df0} fill="#FFFCBF" id="path127" />
            <path d={svgPaths.p377207f2} fill="#FFF212" id="path129" stroke="#A9A000" strokeWidth="1.12252" />
            <path d={svgPaths.p2a34fc00} fill="#FFFCBF" id="path131" />
            <path d={svgPaths.p11465180} fill="#FFF212" id="path133" stroke="#A9A000" strokeWidth="1.12252" />
            <path d={svgPaths.pf4cf480} fill="#FFFCBF" id="path135" />
            <path d={svgPaths.p38293200} fill="#FFF212" id="path137" stroke="#A9A000" strokeWidth="1.0696" />
            <path d={svgPaths.p3e5946c0} fill="#FFFCBF" id="path139" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// Trees Component (placeholder for green dots)
function TreesComponent() {
  return null; // Trees are represented by green dots in the original, simplified here
}

// Text "BOK" Component
function TextComponent() {
  return (
    <div className="absolute inset-[72.15%_29.61%_22.53%_29.95%]" data-name="g1518">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 5">
        <g id="g1518">
          <path d={svgPaths.p18997580} fill="black" id="path383" />
          <path d={svgPaths.pd633900} fill="black" id="path385" />
          <path d={svgPaths.p30681c80} fill="black" id="path387" />
        </g>
      </svg>
    </div>
  );
}

// Header Navigation Component
function HeaderNavigation({ scrollToSection, activeSection }: { scrollToSection: (id: string) => void; activeSection: string }) {
  const menuItems = [
    { id: 'home', label: 'HOME' },
    { id: 'profil', label: 'PROFIL' },
    { id: 'berita', label: 'BERITA' },
    { id: 'agenda', label: 'AGENDA' },
    { id: 'galeri', label: 'GALERI' },
    { id: 'ppid', label: 'PPID' },
  ];

  return (
    <div className="absolute content-stretch flex gap-[357px] items-center left-[92px] top-[24px] z-10">
      {/* Logo and Title */}
      <div className="content-stretch flex gap-[33px] items-center relative shrink-0">
        <LogoComponent />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[198px]">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[20px] text-white w-[332px]">
            PEMERINTAH KABUPATEN BOJONEGORO
          </p>
          <p
            className="font-['Roboto:Medium',sans-serif] font-medium leading-[24px] min-w-full relative shrink-0 text-[#ada257] text-[16px] w-[min-content]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            KECAMATAN KEDEWAN
          </p>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[593px]">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity ${
              activeSection === item.id ? 'opacity-100' : ''
            }`}
          >
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">
              {item.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

// Hero Content Component
function HeroContent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[153px] items-center left-[calc(16.67%+136px)] top-[276px] w-[688px]">
      <div className="content-stretch flex flex-col gap-[61px] items-center relative shrink-0 w-full">
        {/* Main Title */}
        <div className="content-stretch flex flex-col font-['Roboto:Regular',sans-serif] font-normal items-center relative shrink-0 w-full">
          <p className="leading-[normal] relative shrink-0 text-[128px] tracking-[15.36px] w-full text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
            KEDEWAN
          </p>
          <p
            className="font-['Montserrat:Regular',sans-serif] leading-[normal] relative shrink-0 text-[18px] text-center text-white tracking-[4.8px] tracking-[5.4px] w-full"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            JER KARTA RAHARJA MAWA KARYA
          </p>
        </div>

        {/* Search Button */}
        <button className="bg-[#504d19] content-stretch flex items-center pl-[8px] pr-[16px] py-0 relative rounded-[15px] shrink-0 cursor-pointer hover:bg-[#605a1f] transition-colors">
          <div className="mr-[-8px] relative shrink-0 size-[24px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path
                d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
                fill="black"
              />
            </svg>
          </div>
          <div className="content-stretch flex items-center justify-center mr-[-8px] p-[10px] relative shrink-0">
            <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[18px] text-nowrap text-white tracking-[1.8px] whitespace-pre">
              PENCARIAN
            </p>
          </div>
        </button>
      </div>

      {/* Scroll Down Indicator */}
      <div className="h-[55.833px] relative shrink-0 w-[58.75px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59 56">
          <path
            d="M37.3333 28L29.5 35.8333L21.6667 28M29.5 9.33333V35.8333M52.1667 28C52.1667 40.8867 41.7201 51.3333 28.8333 51.3333C15.9466 51.3333 5.5 40.8867 5.5 28C5.5 15.1133 15.9466 4.66667 28.8333 4.66667C41.7201 4.66667 52.1667 15.1133 52.1667 28Z"
            stroke="#C9C8B8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="8"
          />
        </svg>
      </div>
    </div>
  );
}

// Mengenal Kedewan Section
function MengenalKedewanSection({
  carouselIndex,
  handlePrevSlide,
  handleNextSlide,
}: {
  carouselIndex: number;
  handlePrevSlide: () => void;
  handleNextSlide: () => void;
}) {
  return (
    <>
      {/* Section Title */}
      <div id="profil" className="absolute content-stretch flex flex-col items-center left-1/2 top-[958px] translate-x-[-50%] w-[294px]">
        <p
          className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#ada257] text-[16px] text-center w-full"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          PROFIL
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[38px] not-italic relative shrink-0 text-[30px] text-black w-full">
          Mengenal Kedewan
        </p>
      </div>

      {/* Carousel Items */}
      <div
        className="absolute left-[80px] top-[1175px] w-[1280px] overflow-hidden"
        style={{ transform: `translateX(-${carouselIndex * 326}px)`, transition: 'transform 0.5s ease-in-out' }}
      >
        <div className="flex gap-[24px]">
          <CarouselItem image={imgImage3} text="Kuliner Sebagai Energi Pendukung Destinasi Wisata Bojonegoro." maskPosition="32px 4px" />
          <CarouselItem image={imgImage4} text="Potensi Tambang Minyak Tradisional (&quot;Lantung&quot;)" maskPosition="97px 0px" />
          <CarouselItem image={imgImage8} text="Kuliner Sebagai Energi Pendukung Destinasi Wisata Bojonegoro." maskPosition="85px 6px" />
          <CarouselItem image={imgImage7} text="Potensi Tambang Minyak Tradisional (&quot;Lantung&quot;)" maskPosition="60px 10px" />
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevSlide}
        className="absolute left-[-16px] size-[96px] top-[1289.5px] cursor-pointer hover:opacity-70 transition-opacity"
        disabled={carouselIndex === 0}
        style={{ opacity: carouselIndex === 0 ? 0.3 : 1 }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96 96">
          <g clipPath="url(#clip0_1_625)">
            <path d="M64 72.92L56.92 80L16.92 40L56.92 0L64 7.08L31.08 40L64 72.92Z" fill="black" fillOpacity="0.2" />
          </g>
          <defs>
            <clipPath id="clip0_1_625">
              <rect fill="white" height="96" width="96" />
            </clipPath>
          </defs>
        </svg>
      </button>

      <button
        onClick={handleNextSlide}
        className="absolute right-[16px] size-[96px] top-[1289.5px] cursor-pointer hover:opacity-70 transition-opacity"
        disabled={carouselIndex >= 1}
        style={{ opacity: carouselIndex >= 1 ? 0.3 : 1 }}
      >
        <svg className="block size-full rotate-180" fill="none" preserveAspectRatio="none" viewBox="0 0 96 96">
          <g clipPath="url(#clip0_1_625_2)">
            <path d="M64 72.92L56.92 80L16.92 40L56.92 0L64 7.08L31.08 40L64 72.92Z" fill="black" fillOpacity="0.2" />
          </g>
          <defs>
            <clipPath id="clip0_1_625_2">
              <rect fill="white" height="96" width="96" />
            </clipPath>
          </defs>
        </svg>
      </button>
    </>
  );
}

// Reusable Carousel Item Component
function CarouselItem({ image, text, maskPosition }: { image: string; text: string; maskPosition: string }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start w-[302px] flex-shrink-0">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
        <div
          className="[grid-area:1_/_1] h-[280px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[302px_271px] relative w-[360px]"
          style={{ 
            maskImage: `url('${imgImage2}')`,
            WebkitMaskImage: `url('${imgImage2}')`,
            maskPosition: maskPosition,
            WebkitMaskPosition: maskPosition,
          }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={image} />
        </div>
      </div>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] min-w-full not-italic relative shrink-0 text-[16px] text-black text-justify w-[min-content]">
        {text}
      </p>
    </div>
  );
}

// Berita Section
function BeritaSection({
  newsCarouselIndex,
  handlePrevNews,
  handleNextNews,
}: {
  newsCarouselIndex: number;
  handlePrevNews: () => void;
  handleNextNews: () => void;
}) {
  return (
    <>
      {/* Berita Title */}
      <div id="berita" className="absolute content-stretch flex items-center justify-center left-[calc(50%+0.5px)] p-[10px] top-[1809px] translate-x-[-50%]">
        <p
          className="font-['Roboto:Bold',sans-serif] font-bold leading-[38px] relative shrink-0 text-[30px] text-nowrap text-white whitespace-pre"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          BERITA
        </p>
      </div>

      {/* Main News Article */}
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[80px] top-[1903px] w-[1337px]">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] min-w-full not-italic relative shrink-0 text-[#e6e2cb] text-[20px] w-[min-content]">
          TERBARU
        </p>
        <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
          {/* Featured Image */}
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div
              className="[grid-area:1_/_1] h-[338px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19px_26px] mask-size-[411px_254px] ml-[-19px] mt-[-26px] relative w-[449px]"
              style={{ maskImage: `url('${imgImage5}')`, WebkitMaskImage: `url('${imgImage5}')` }}
            >
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage6} />
            </div>
          </div>

          {/* News Content */}
          <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-[759px]">
            <div className="content-stretch flex flex-col gap-[23px] items-start relative shrink-0 w-full">
              <p
                className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-white w-full"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                19 November 2023
              </p>
              <div className="content-stretch flex flex-col items-start pb-[3px] pt-0 px-0 relative shrink-0 text-justify w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[18px] text-white w-full">
                  Selamat Datang Tim Kemendesa, Pemutakhiran data SDGs Desa, untuk Tepat Sasaran Program Pembangunan
                </p>
                <p
                  className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#fef3f2] text-[16px] w-full"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  Tanpa data pembangunan akan buta. Diakui bersama bahwa desa adalah sumber data terbaik dalam proses perencanaan pembangunan.
                  Pada hari Minggu 19 Januari 2023 tim dari Kementerian Desa
                </p>
              </div>
            </div>
            <p
              className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#fda29b] text-[16px] w-full cursor-pointer hover:underline"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              Baca selengkapnya
            </p>
          </div>
        </div>
      </div>

      {/* News Carousel */}
      <div className="absolute left-[calc(50%+0.25px)] top-[2235px] translate-x-[-50%] w-[1450px] flex items-center">
        <button
          onClick={handlePrevNews}
          className="relative shrink-0 size-[96px] cursor-pointer hover:opacity-70 transition-opacity"
          style={{ opacity: newsCarouselIndex === 0 ? 0.3 : 1 }}
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96 96">
            <g clipPath="url(#clip0_1_712)">
              <path d="M64 72.92L56.92 80L16.92 40L56.92 0L64 7.08L31.08 40L64 72.92Z" fill="black" fillOpacity="0.2" />
            </g>
            <defs>
              <clipPath id="clip0_1_712">
                <rect fill="white" height="96" width="96" />
              </clipPath>
            </defs>
          </svg>
        </button>

        <div className="overflow-hidden w-[1258px]">
          <div className="flex gap-[21px]" style={{ transform: `translateX(-${newsCarouselIndex * 323}px)`, transition: 'transform 0.5s ease-in-out' }}>
            <NewsCard1 />
            <NewsCard2 />
            <NewsCard3 />
            <NewsCard4 />
          </div>
        </div>

        <button
          onClick={handleNextNews}
          className="flex items-center justify-center relative shrink-0 cursor-pointer hover:opacity-70 transition-opacity"
          style={{ opacity: newsCarouselIndex >= 1 ? 0.3 : 1 }}
        >
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <div className="relative size-[96px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96 96">
                <g clipPath="url(#clip0_1_606)">
                  <path d="M64 72.92L56.92 80L16.92 40L56.92 0L64 7.08L31.08 40L64 72.92Z" fill="black" fillOpacity="0.2" />
                </g>
                <defs>
                  <clipPath id="clip0_1_606">
                    <rect fill="white" height="96" width="96" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </button>
      </div>
    </>
  );
}

// News Cards
function NewsCard1() {
  return (
    <div className="content-stretch flex flex-col gap-[17px] items-center relative shrink-0 w-[313px] flex-shrink-0">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
        <div
          className="[grid-area:1_/_1] h-[269.838px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[2.084px_32.67px] mask-size-[302px_184px] ml-[-2.08px] mt-[-32.67px] relative w-[307.249px]"
          style={{ maskImage: `url('${imgImage9}')`, WebkitMaskImage: `url('${imgImage9}')` }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage10} />
        </div>
      </div>
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative w-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[293px]">
              <p
                className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#98a2b3] text-[16px] w-full"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                16 Novermber 2023
              </p>
              <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#fef3f2] text-[18px] w-full">
                <p className="mb-0">Rencana Kerja Pemerintah Desa Tahun 2024 se-Kecamatan Kedewan</p>
                <p>&nbsp;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewsCard2() {
  return (
    <div className="content-stretch flex flex-col gap-[17px] items-center relative shrink-0 w-[302px] flex-shrink-0">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
        <div
          className="[grid-area:1_/_1] h-[245.519px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.412px_40.79px] mask-size-[302px_184px] ml-[-0.41px] mt-[-40.79px] relative w-[330.442px]"
          style={{ maskImage: `url('${imgImage9}')`, WebkitMaskImage: `url('${imgImage9}')` }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage11} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[293px]">
        <p
          className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#98a2b3] text-[16px] w-full"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          16 Novermber 2023
        </p>
        <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#fef3f2] text-[18px] w-full">
          <p className="mb-0">Rencana Kerja Pemerintah Desa Tahun 2024 se-Kecamatan Kedewan</p>
          <p>&nbsp;</p>
        </div>
      </div>
    </div>
  );
}

function NewsCard3() {
  return (
    <div className="content-stretch flex flex-col gap-[19px] items-center relative shrink-0 w-[302px] flex-shrink-0">
      <div className="h-[182px] relative rounded-[20px] shrink-0 w-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
          <img alt="" className="absolute h-[146.46%] left-0 max-w-none top-[-6.89%] w-full" src={imgRectangle7} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 text-[16px] w-[293px]">
        <p
          className="font-['Roboto:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#98a2b3] w-full"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          16 Novermber 2023
        </p>
        <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#fef3f2] w-full">
          <p className="mb-0">Rencana Kerja Pemerintah Desa Tahun 2024 se-Kecamatan Kedewan</p>
          <p className="text-[16px]">&nbsp;</p>
        </div>
      </div>
    </div>
  );
}

function NewsCard4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[304.5px] flex-shrink-0">
      <div className="h-[191px] relative rounded-[20px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgRectangle8} />
      </div>
      <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-start not-italic relative shrink-0 w-[293px]">
        <p className="leading-[24px] relative shrink-0 text-[#98a2b3] text-[16px] w-full">16 Novermber 2023</p>
        <div className="leading-[28px] relative shrink-0 text-[#fef3f2] text-[18px] w-full">
          <p className="mb-0">Rencana Kerja Pemerintah Desa Tahun 2024 se-Kecamatan Kedewan</p>
          <p>&nbsp;</p>
        </div>
      </div>
    </div>
  );
}

// Footer Section
function FooterSection() {
  return (
    <>
      {/* Footer Logo */}
      <div id="agenda" className="absolute content-stretch flex gap-[33px] items-center left-1/2 top-[2736px] translate-x-[-50%]">
        <LogoComponent />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[198px]">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[20px] text-black w-[332px]">
            PEMERINTAH KABUPATEN BOJONEGORO
          </p>
          <p
            className="font-['Roboto:Medium',sans-serif] font-medium leading-[24px] min-w-full relative shrink-0 text-[#ada257] text-[16px] w-[min-content]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            KECAMATAN KEDEWAN
          </p>
        </div>
      </div>

      {/* Social Media Icons */}
      <div id="galeri" className="absolute content-stretch flex items-center justify-between left-[calc(50%+0.5px)] top-[3053px] translate-x-[-50%] w-[415px]">
        <a href="#" className="relative shrink-0 size-[93px] cursor-pointer hover:opacity-80 transition-opacity">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 93 93">
            <path
              d="M46.5 0C20.8132 0 0 20.8132 0 46.5C0 72.1868 20.8132 93 46.5 93C72.1868 93 93 72.1868 93 46.5C93 20.8132 72.1868 0 46.5 0ZM58.2581 32.5186H52.6775C51.3294 32.5186 50.5697 33.0186 50.5697 34.6721V39.5698H58.2581L57.093 48.9512H50.5697V73.2093H40.0581V48.9512H34.5465V39.5698H40.0581V33.0186C40.0581 26.2713 43.093 21 52.1171 21H58.2581V32.5186Z"
              fill="#ADA257"
            />
          </svg>
        </a>

        <a href="#" className="overflow-clip relative shrink-0 size-[82px] cursor-pointer hover:opacity-80 transition-opacity">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
            <g>
              <path
                d="M62.7812 0H19.2188C8.60453 0 0 8.60453 0 19.2188V62.7812C0 73.3955 8.60453 82 19.2188 82H62.7812C73.3955 82 82 73.3955 82 62.7812V19.2188C82 8.60453 73.3955 0 62.7812 0Z"
                fill="white"
              />
              <path
                d="M62.7812 0H19.2188C8.60453 0 0 8.60453 0 19.2188V62.7812C0 73.3955 8.60453 82 19.2188 82H62.7812C73.3955 82 82 73.3955 82 62.7812V19.2188C82 8.60453 73.3955 0 62.7812 0Z"
                fill="#ADA257"
              />
              <path d="M55 29L41 52L28 38" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        </a>

        <a href="#" className="overflow-clip relative shrink-0 size-[92px] cursor-pointer hover:opacity-80 transition-opacity">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 92">
            <g>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M42.1667 23C37.0834 23 32.2082 25.0193 28.6138 28.6138C25.0193 32.2082 23 37.0834 23 42.1667C23 47.25 25.0193 52.1251 28.6138 55.7195C32.2082 59.314 37.0834 61.3333 42.1667 61.3333C47.25 61.3333 52.1251 59.314 55.7195 55.7195C59.314 52.1251 61.3333 47.25 61.3333 42.1667C61.3333 37.0834 59.314 32.2082 55.7195 28.6138C52.1251 25.0193 47.25 23 42.1667 23ZM30.6667 42.1667C30.6667 45.2167 31.8783 48.1417 34.0349 50.2984C36.1916 52.4551 39.1167 53.6667 42.1667 53.6667C45.2167 53.6667 48.1417 52.4551 50.2984 50.2984C52.4551 48.1417 53.6667 45.2167 53.6667 42.1667C53.6667 39.1167 52.4551 36.1916 50.2984 34.0349C48.1417 31.8783 45.2167 30.6667 42.1667 30.6667C39.1167 30.6667 36.1916 31.8783 34.0349 34.0349C31.8783 36.1916 30.6667 39.1167 30.6667 42.1667Z"
                fill="black"
              />
              <path
                d="M65.1667 15.3333C64.15 15.3333 63.175 15.7372 62.4561 16.4561C61.7372 17.175 61.3333 18.15 61.3333 19.1667C61.3333 20.1833 61.7372 21.1584 62.4561 21.8772C63.175 22.5961 64.15 23 65.1667 23C66.1833 23 67.1584 22.5961 67.8772 21.8772C68.5961 21.1584 69 20.1833 69 19.1667C69 18.15 68.5961 17.175 67.8772 16.4561C67.1584 15.7372 66.1833 15.3333 65.1667 15.3333Z"
                fill="black"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.3333 0C11.2667 0 7.36659 1.61547 4.49103 4.49103C1.61547 7.36659 0 11.2667 0 15.3333V69C0 73.0667 1.61547 76.9667 4.49103 79.8423C7.36659 82.7179 11.2667 84.3333 15.3333 84.3333H69C73.0667 84.3333 76.9667 82.7179 79.8423 79.8423C82.7179 76.9667 84.3333 73.0667 84.3333 69V15.3333C84.3333 11.2667 82.7179 7.36659 79.8423 4.49103C76.9667 1.61547 73.0667 0 69 0H15.3333ZM69 7.66667H15.3333C13.3 7.66667 11.35 8.4744 9.91218 9.91218C8.4744 11.35 7.66667 13.3 7.66667 15.3333V69C7.66667 71.0333 8.4744 72.9834 9.91218 74.4212C11.35 75.8589 13.3 76.6667 15.3333 76.6667H69C71.0333 76.6667 72.9834 75.8589 74.4212 74.4212C75.8589 72.9834 76.6667 71.0333 76.6667 69V15.3333C76.6667 13.3 75.8589 11.35 74.4212 9.91218C72.9834 8.4744 71.0333 7.66667 69 7.66667Z"
                fill="#ADA257"
              />
            </g>
          </svg>
        </a>

        <a href="#" className="relative shrink-0 size-[91px] cursor-pointer hover:opacity-80 transition-opacity">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91 91">
            <path
              d="M89.8438 22.2188C88.9714 16.9193 84.9974 12.8125 79.6104 11.9271C72.4375 10.7188 44.3125 10.7188 44.3125 10.7188C44.3125 10.7188 16.2747 10.7188 9.01471 11.9271C3.62771 12.8125 -0.346292 16.9193 -1.21867 22.2188C-2.40625 29.5156 -2.40625 45 -2.40625 45C-2.40625 45 -2.40625 60.5703 -1.21867 67.7812C-0.346292 73.0807 3.62771 77.1875 9.01471 78.0729C16.2747 79.2812 44.3125 79.2812 44.3125 79.2812C44.3125 79.2812 72.4375 79.2812 79.6104 78.0729C84.9974 77.1875 88.9714 73.0807 89.8438 67.7812C91.0313 60.5703 91.0313 45 91.0313 45C91.0313 45 91.0313 29.5156 89.8438 22.2188ZM35.0313 59.0625V30.9375L59.8438 45L35.0313 59.0625Z"
              fill="#ADA257"
            />
          </svg>
        </a>
      </div>

      {/* Contact Info */}
      <div id="ppid" className="absolute content-stretch flex gap-[168px] items-center left-[calc(50%+0.25px)] top-[2883px] translate-x-[-50%]">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[217px]">
          <div className="relative shrink-0 size-[49px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 49">
              <path
                d="M33.6548 24.451L46.2131 13.5403V35.2371L33.6548 24.451ZM17.4726 26.2987L21.8826 30.1268C22.5747 30.7148 23.4771 31.0701 24.4633 31.0701H24.498H24.5245C25.5127 31.0701 26.4151 30.7128 27.1154 30.1207L27.1093 30.1248L31.5193 26.2967L44.9248 37.8096H4.07313L17.4726 26.2987ZM4.05475 10.9535H44.9493L25.3065 28.0137C25.0866 28.1901 24.8125 28.2853 24.5306 28.2832H24.502H24.4755C24.1926 28.2852 23.9178 28.1893 23.6976 28.0117L23.6997 28.0137L4.05475 10.9535ZM2.78688 13.5383L15.3431 24.449L2.78688 35.229V13.5383ZM46.8869 8.55458C46.3969 8.30958 45.8211 8.16667 45.2107 8.16667H3.79546C3.20396 8.16901 2.62083 8.30658 2.09067 8.56888L2.11313 8.55867C1.47994 8.87203 0.946713 9.35581 0.573411 9.95561C0.200109 10.5554 0.00152994 11.2475 0 11.954L0 36.8051C0.00108087 37.8109 0.40109 38.7751 1.11226 39.4863C1.82343 40.1974 2.78767 40.5975 3.79342 40.5985H45.2045C46.2103 40.5975 47.1745 40.1974 47.8857 39.4863C48.5969 38.7751 48.9969 37.8109 48.998 36.8051V11.954C48.998 10.4697 48.1425 9.18342 46.8971 8.56479L46.8746 8.55458H46.8869Z"
                fill="#403E14"
              />
            </svg>
          </div>
          <p
            className="font-['Roboto:Medium',sans-serif] font-medium leading-[28px] min-w-full relative shrink-0 text-[#403e14] text-[18px] text-center w-[min-content]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Kedewan
          </p>
        </div>

        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[166px]">
          <div className="relative shrink-0 size-[55px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55 55">
              <path
                d="M23.5438 31.625C26.2542 34.3354 29.4188 36.5292 33.3021 38.3167C33.7083 38.5042 33.9021 38.5042 34.3083 38.5042C35.1208 38.5042 35.9333 37.8625 36.3396 37.4562L40.8083 33.1979C41.2146 32.7917 42.2333 32.3854 42.8396 32.3854C43.2458 32.3854 43.6521 32.5833 44.0583 32.7917L52.5896 38.0896C53.4021 38.5042 53.8083 39.1146 53.8083 39.9271C53.8083 40.5375 53.6104 41.1479 53.1958 41.7583L49.6583 46.6417C49.0479 47.4542 48.2354 48.0646 47.2167 48.4708C46.4042 48.675 45.5917 48.8729 44.7792 48.8729C40.9938 48.8729 37.4563 47.6521 33.9021 46.2396C28.6042 43.7333 23.95 40.3396 19.9 36.0812C15.85 32.2312 12.6604 27.7729 10.15 22.6729C8.12916 18.6229 7.31666 15.2896 7.31666 11.9146C7.31666 10.4938 7.51458 9.27292 8.1125 8.25417C8.51875 7.4375 9.12916 6.62917 9.9375 6.025L14.8229 2.4875C15.2292 2.28958 15.6354 2.08333 16.2458 2.08333C17.0604 2.08333 17.6708 2.69375 18.0771 3.09583L23.5438 11.8313C23.7417 12.2375 23.95 12.8479 23.95 13.4562C23.95 14.2688 23.3396 15.0833 22.7292 15.6938L20.4271 18.2083C19.8167 18.8188 19.6188 19.2229 19.6188 19.8333C19.6188 20.2417 19.6188 20.4396 19.8167 20.85C20.4292 22.4729 21.85 24.5062 23.5438 26.2L23.5438 31.625Z"
                stroke="#403E14"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <p
            className="font-['Roboto:Medium',sans-serif] font-medium leading-[28px] min-w-full relative shrink-0 text-[#403e14] text-[18px] w-[min-content]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            (0353) 881454
          </p>
        </div>

        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[296px]">
          <div className="relative shrink-0 size-[48px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
              <path
                d="M13.6406 0.75C20.617 0.75 26.5312 6.64187 26.5312 13.7902C26.5312 21.0519 20.5208 26.148 14.9692 29.613C14.565 29.8455 14.1069 29.9679 13.6406 29.9679C13.1743 29.9679 12.7162 29.8455 12.312 29.613C6.77078 26.1136 0.75 21.0777 0.75 13.7902C0.75 6.64187 6.66422 0.75 13.6406 0.75Z"
                stroke="#403E14"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <p
            className="font-['Roboto:Medium',sans-serif] font-medium leading-[28px] min-w-full relative shrink-0 text-[#403e14] text-[18px] text-center w-[min-content]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Kecamatan Kedewan di Kabupaten Bojonegoro
          </p>
        </div>
      </div>
    </>
  );
}
