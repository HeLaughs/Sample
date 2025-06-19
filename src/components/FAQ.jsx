import React, { useState } from "react";

const FAQItem = ({ question, answer, isOpen, toggleOpen }) => {
  return (
    <div className="mb-4">
      <button
        className="w-full text-left py-4 px-6 rounded-lg flex justify-between items-center bg-gray-50 border border-yellow-300"
        onClick={toggleOpen}
      >
        <span className="font-medium text-gray-800">{question}</span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-black"
        >
          {isOpen ? <line x1="5" y1="12" x2="19" y2="12"></line> : 
          <>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </>}
        </svg>
      </button>
      
      {isOpen && (
        <div className="p-4 bg-white rounded-b-lg border-l border-r border-b border-yellow-300">
          <p className="text-gray-700">{answer}</p>
        </div>
      )}
    </div>
  );
};

const QuoteBanner = () => {
  return (
    <div className="my-16 flex items-center">
      <svg width="52" height="37" viewBox="0 0 52 37" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.427 13.75C13.6768 13.75 15.876 14.4171 17.7466 15.667C19.6172 16.9169 21.0752 18.6935 21.9361 20.772C22.7971 22.8505 23.0223 25.1376 22.5834 27.3442C22.1445 29.5507 21.0612 31.5775 19.4703 33.1683C17.8795 34.7592 15.8527 35.8425 13.6462 36.2814C11.4396 36.7203 9.15249 36.4951 7.07398 35.6341C4.99547 34.7732 3.21893 33.3152 1.96903 31.4446C0.719132 29.574 0.052 27.3748 0.052 25.125L0 23.5C0 17.4663 2.39687 11.6798 6.66332 7.41332C10.9298 3.14687 16.7163 0.75 22.75 0.75V7.25C20.6151 7.24426 18.5002 7.66181 16.5277 8.4785C14.5551 9.29518 12.764 10.4948 11.258 12.008C10.6726 12.5922 10.1326 13.2201 9.64275 13.8865C10.2256 13.7933 10.8193 13.7468 11.4237 13.7468L11.427 13.75ZM40.677 13.75C42.9268 13.75 45.126 14.4171 46.9966 15.667C48.8672 16.9169 50.3252 18.6935 51.1861 20.772C52.0471 22.8505 52.2723 25.1376 51.8334 27.3442C51.3945 29.5507 50.3112 31.5775 48.7203 33.1683C47.1295 34.7592 45.1027 35.8425 42.8962 36.2814C40.6896 36.7203 38.4025 36.4951 36.324 35.6341C34.2455 34.7732 32.4689 33.3152 31.219 31.4446C29.9691 29.574 29.302 27.3748 29.302 25.125L29.25 23.5C29.25 17.4663 31.6469 11.6798 35.9133 7.41332C40.1798 3.14687 45.9663 0.75 52 0.75V7.25C49.8651 7.24426 47.7502 7.66181 45.7777 8.4785C43.8051 9.29518 42.014 10.4948 40.508 12.008C39.9226 12.5922 39.3826 13.2201 38.8927 13.8865C39.4756 13.7933 40.0703 13.75 40.677 13.75Z" fill="#C1DFA0"/>
</svg>
      <h3 className="text-3xl md:text-3xl font-bold ml-2">
        BUILDING BRIDGES, CHANGING LIVES—TOGETHER WE RISE!
      </h3>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqData = [
    {
      question: "What is Zynamis Foundation",
      answer: "Zynamis Foundation is a non-profit organization dedicated to improving the lives of communities through education, sports, and development initiatives."
    },
    {
      question: "What causes does your Foundation Support",
      answer: "Our foundation supports various causes including youth education, sports development, healthcare access, and community infrastructure projects."
    },
    {
      question: "Where does Zynamis Foundation Operate",
      answer: "Zynamis Foundation operates in multiple regions across the country, focusing on undeserved communities and areas with the greatest need."
    },
    {
      question: "How can I get involved with Zynamis Foundation?",
      answer: "You can get involved by volunteering, donating, or partnering with us on specific projects. Contact us through our website for more information."
    },
    {
      question: "What impact has Zynamis Foundation made so far?",
      answer: "We have successfully implemented numerous projects that have benefited thousands of individuals, including building schools, providing sports equipment, and organizing community development programs."
    }
  ];
  
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <section className="py-16 bg-white relative">
      <div className="absolute left-0 top-0 h-full z-10">
            {/* <div className="flex flex-col h-full"> */}
                  <svg width="55" height="913" viewBox="0 0 55 913" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clip-path="url(#clip0_1_419)">
      <path d="M-26.2832 53.4079C1.37708 90.044 52.3461 108.358 53.0949 105.481C67.5964 87.7419 76.1068 78.3449 92.927 64.1821C82.9898 56.3459 79.2258 58.5681 62.4312 51.9051C45.6366 45.242 35.6851 37.9974 20.8598 23.2953C6.03436 8.59318 -2.56854 -18.1317 -2.56854 -18.1317L-55.3228 0.992494C-55.3228 0.992494 -53.9434 16.7718 -26.2832 53.4079Z" fill="#F0592B"/>
      <circle cx="35.7087" cy="35.7087" r="35.7087" transform="matrix(0.940132 -0.340811 -0.340811 -0.940132 47.4722 39.28)" fill="#F0592B"/>
      <path d="M65.6394 186.694C78.9957 232.861 62.3727 287.072 59.4913 285.895C35.5254 286.922 22.3102 288.16 -0.11269 293.374C-0.447116 280.129 3.77676 278.368 8.72742 260.111C13.6781 241.854 13.8485 228.968 10.8255 207.319C7.80251 185.669 -9.20133 161.693 -9.20133 161.693L39.9222 129.472C39.9222 129.472 52.2831 140.527 65.6394 186.694Z" fill="#F5D11A"/>
      <circle cx="-44.2357" cy="228.896" r="37.3852" transform="rotate(146.738 -44.2357 228.896)" fill="#F5D11A"/>
      <path d="M93.4373 344.565C91.1878 388.556 60.5603 430.542 58.4166 428.659C37.3482 422.375 25.5296 419.492 4.54447 417.297C8.21957 405.723 12.4057 405.461 22.1594 391.128C31.913 376.794 35.9179 365.683 39.7798 346.023C43.6416 326.364 36.0886 300.505 36.0886 300.505L88.2881 287.297C88.2881 287.297 95.6868 300.573 93.4373 344.565Z" fill="#D41F26"/>
      <circle cx="-14.377" cy="348.234" r="34.2647" transform="rotate(165.801 -14.377 348.234)" fill="#D41F26"/>
      <path d="M3.38903 474.773C34.653 443.743 85.5605 433.291 85.8798 436.126C97.2372 454.951 104.04 465.036 118.088 480.78C107.581 486.869 104.309 484.246 87.4489 488.287C70.5889 492.327 60.1496 497.853 44.065 509.798C27.9803 521.743 16.168 545.955 16.168 545.955L-31.3347 520.603C-31.3347 520.603 -27.8749 505.803 3.38903 474.773Z" fill="#D41F26"/>
      <circle cx="85.6162" cy="544.602" r="34.2647" transform="rotate(28.0885 85.6162 544.602)" fill="#D41F26"/>
      <path d="M125.624 682.27C94.2706 713.209 43.3331 723.514 43.022 720.678C31.719 701.821 24.9449 691.716 10.9434 675.931C21.4673 669.873 24.7321 672.505 41.6037 668.513C58.4752 664.521 68.9304 659.026 85.0496 647.128C101.169 635.229 113.051 611.051 113.051 611.051L160.48 636.54C160.48 636.54 156.978 651.33 125.624 682.27Z" fill="#EF4F23"/>
      <circle cx="43.5991" cy="612.203" r="34.2647" transform="rotate(-151.746 43.5991 612.203)" fill="#EF4F23"/>
      <path d="M103.457 775.688C95.5476 819.021 59.7562 856.701 57.8735 854.558C37.7927 845.606 26.4451 841.222 5.91904 836.336C11.0575 825.333 15.2423 825.614 26.7648 812.66C38.2872 799.705 43.693 789.204 50.0604 770.207C56.4279 751.211 52.2764 724.593 52.2764 724.593L105.744 718.234C105.744 718.234 111.367 732.355 103.457 775.688Z" fill="#F5D11A"/>
      <circle cx="-3.92853" cy="765.408" r="34.2647" transform="rotate(173.218 -3.92853 765.408)" fill="#F5D11A"/>
      <path d="M146.348 870.151C162.923 910.963 152.936 961.963 150.198 961.165C128.449 964.385 116.521 966.773 96.5777 973.663C95.0105 961.621 98.6931 959.614 101.466 942.499C104.239 925.385 103.166 913.622 98.3473 894.176C93.5285 874.729 75.7435 854.494 75.7435 854.494L117.452 820.44C117.452 820.44 129.773 829.34 146.348 870.151Z" fill="#D41F26"/>
      <circle cx="50.2124" cy="919.093" r="34.2647" transform="rotate(140.77 50.2124 919.093)" fill="#D41F26"/>
      <path d="M83.3482 1010.15C99.9231 1050.96 89.9365 1101.96 87.1977 1101.16C65.4491 1104.39 53.5207 1106.77 33.5777 1113.66C32.0105 1101.62 35.6931 1099.61 38.466 1082.5C41.2389 1065.39 40.1662 1053.62 35.3473 1034.18C30.5285 1014.73 12.7435 994.494 12.7435 994.494L54.452 960.44C54.452 960.44 66.7733 969.34 83.3482 1010.15Z" fill="#EF4F23"/>
      <circle cx="-12.7876" cy="1059.09" r="34.2647" transform="rotate(140.77 -12.7876 1059.09)" fill="#EF4F23"/>
      <path d="M79.1152 1181.46C68.9164 1224.31 31.1753 1260.04 29.409 1257.8C9.8317 1247.79 -1.26711 1242.81 -21.5049 1236.85C-15.7896 1226.13 -11.6257 1226.63 0.568191 1214.31C12.762 1201.99 18.7177 1191.79 26.0845 1173.15C33.4513 1154.52 30.7187 1127.72 30.7187 1127.72L84.4486 1124.21C84.4486 1124.21 89.3139 1138.61 79.1152 1181.46Z" fill="#D41F26"/>
      <circle cx="-27.5736" cy="1165.49" r="34.2647" transform="rotate(176.261 -27.5736 1165.49)" fill="#D41F26"/>
      <path d="M169.864 1266C126.586 1274.21 78.5545 1254.36 79.8773 1251.84C81.0073 1229.88 81.017 1217.72 78.1934 1196.81C90.308 1197.64 91.5505 1201.65 107.782 1207.74C124.014 1213.83 135.757 1215.1 155.773 1214.21C175.788 1213.32 199.132 1199.87 199.132 1199.87L224.295 1247.47C224.295 1247.47 213.142 1257.8 169.864 1266Z" fill="#EF4F23"/>
      <path d="M101.934 1433.4C145.417 1440.44 183.809 1475.47 181.704 1477.39C173.158 1497.65 169.002 1509.08 164.53 1529.7C153.426 1524.79 153.623 1520.6 140.44 1509.34C127.256 1498.08 116.648 1492.88 97.5276 1486.9C78.4073 1480.91 51.8779 1485.6 51.8779 1485.6L44.4457 1432.27C44.4457 1432.27 58.4505 1426.37 101.934 1433.4Z" fill="#D41F26"/>
      <path d="M42.6244 1521.18C52.2749 1564.16 34.0515 1612.83 31.481 1611.59C9.49885 1611.2 -2.65983 1611.59 -23.4633 1615.12C-23.0324 1602.98 -19.0703 1601.6 -13.5255 1585.18C-7.98071 1568.75 -7.10796 1556.97 -8.66907 1537C-10.2302 1517.02 -24.4521 1494.14 -24.4521 1494.14L22.2807 1467.4C22.2807 1467.4 32.9739 1478.2 42.6244 1521.18Z" fill="#008043"/>
      <path d="M117.228 1708.76C74.847 1696.75 40.7509 1657.53 43.064 1655.86C53.8893 1636.72 59.3358 1625.85 66.1565 1605.88C76.6192 1612.04 75.94 1616.18 87.7369 1628.89C99.5338 1641.59 109.472 1647.98 127.775 1656.13C146.077 1664.28 172.97 1662.68 172.97 1662.68L174.202 1716.51C174.202 1716.51 159.61 1720.76 117.228 1708.76Z" fill="#008043"/>
      <path d="M-14.0807 1759.38C-6.01873 1716.07 29.9048 1678.52 31.78 1680.67C51.8292 1689.69 63.1613 1694.12 83.6701 1699.07C78.493 1710.06 74.3092 1709.76 62.7413 1722.68C51.1734 1735.59 45.7307 1746.07 39.2966 1765.05C32.8624 1784.02 36.9203 1810.65 36.9203 1810.65L-16.5695 1816.82C-16.5695 1816.82 -22.1426 1802.68 -14.0807 1759.38Z" fill="#F5D11A"/>
      <path d="M66.1357 1333.71C76.7617 1376.46 59.6505 1425.53 57.0524 1424.35C35.067 1424.46 22.9206 1425.13 2.20262 1429.13C2.35727 1416.98 6.28708 1415.52 11.4566 1398.97C16.6262 1382.42 17.2306 1370.62 15.2154 1350.69C13.2002 1330.76 -1.53872 1308.21 -1.53872 1308.21L44.5735 1280.41C44.5735 1280.41 55.5097 1290.96 66.1357 1333.71Z" fill="#F5D11A"/>
      <circle cx="-35.9641" cy="1368.54" r="34.2647" transform="rotate(148.914 -35.9641 1368.54)" fill="#F5D11A"/>
      </g>
      <defs>
      <clipPath id="clip0_1_419">
      <rect width="58" height="1811.67" fill="white" transform="translate(-3 0.800293)"/>
      </clipPath>
      </defs>
      </svg>
            </div>
            {/* </div> */}
      <div className="container mx-auto px-4">
        {/* FAQ Question Bubble Icon */}
        <div className="relative mb-8">
          <div className="absolute top-0 left-4 md:left-16 -mt-2">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" fill="#E84C3D" />
              <text x="22" y="42" fill="white" fontSize="28" fontWeight="bold">?</text>
              <circle cx="18" cy="18" r="16" fill="#E84C3D" />
              <text x="12" y="24" fill="white" fontSize="16" fontWeight="bold">?</text>
            </svg>
          </div>
          <h2 className="text-5xl font-bold text-center text-yellow-400 mb-16">FAQs</h2>
        </div>
        
        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {faqData.slice(0, 3).map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              toggleOpen={() => toggleFAQ(index)}
            />
          ))}
          
          {/* See more button */}
          <div className="flex justify-center mt-8 mb-16">
            <a 
              href="#more-faqs" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-md inline-flex items-center"
            >
              See more
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="ml-2"
              >
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </a>
          </div>
        </div>
        
        {/* Quote section */}
        <QuoteBanner />
        
        {/* Foundation info section with image */}
        <div className="flex flex-col md:flex-row items-center mt-12">
          <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8 relative">
            <div className="relative inline-block">
              <div className="absolute -left-4 -top-4 w-64 h-64 bg-black rounded-tl-3xl"></div>
              <div className="absolute -left-4 top-16 w-32 h-32 bg-red-600 rounded-bl-xl"></div>
              <div className="absolute left-24 top-16 w-32 h-32 bg-green-500 rounded-tr-xl"></div>
              <div className="absolute left-24 -top-4 w-32 h-32 bg-orange-500"></div>
              <div className="absolute left-8 top-40 w-48 h-48 bg-yellow-400"></div>
              <img 
                src="../assets/images/boyball.png" 
                alt="Child with soccer ball" 
                className="relative z-10 mt-40 ml-20"
              />
            </div>
          </div>
          <div className="md:w-1/2">
            <p className="text-gray-700 mb-4">
              Sed Ut Perspiciatis Unde Omnis Iste Natus Error Sit Voluptatem Accusantium
              Doloremque Laudantium. Totam Rem Aperiam, Eaque Ipsa Quae Ab Illo Inventore
              Veritatis Et Quasi Architecto Beatae Vitae Dicta Sunt Explicabo. Nemo Enim Ipsam
              Voluptatem Quia Voluptas Sit Aspernatur Aut Odit Aut Fugit, Sed Quia Consequuntur
              Magni Dolores Eos Qui Ratione Voluptatem Sequi Nesciunt.
            </p>
            <p className="text-gray-700">
              Neque Porro Quisquam Est, Qui Dolorem Ipsum Quia Dolor Sit Amet, Consectetur, Adipisci Velit. Sed Quia Non
              Numquam Eius Modi Tempora Incidunt Ut Labore Et Dolore Magnam Aliquam
              Quaerat Voluptatem. Ut Enim Ad Minima Veniam, Quis Nostrum Exercitationem
              Ullam Corporis Suscipit Laboriosam, Nisi Ut Aliquid Ex Ea Commodi Consequatur?
              Quis Autem Vel Eum Iu
            </p>
          </div>
        </div>
      </div>
      
      {/* Chat icon on the right */}
      <div className="hidden md:block absolute top-48 right-16">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#E84C3D" />
          <circle cx="28" cy="30" r="16" fill="#E84C3D" stroke="white" strokeWidth="2" />
          <text x="24" y="36" fill="white" fontSize="18" fontWeight="bold">?</text>
          <path d="M60 28 A20 20 0 0 0 40 48 L46 60 L52 48 A20 20 0 0 0 60 28" fill="#E84C3D" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
};

export default FAQ;