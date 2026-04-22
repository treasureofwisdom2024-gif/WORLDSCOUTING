import React from 'react';

interface CertificateProps {
  userName: string;
  courseName: string;
  totalHours: number;
  date: string;
  serialNumber: string;
}

const Certificate: React.FC<CertificateProps> = ({ userName, courseName, totalHours, date, serialNumber }) => {
  return (
    <div id="printable-certificate" className="hidden print:flex flex-col items-center justify-center w-[297mm] h-[210mm] relative bg-white border-[16px] border-primary" style={{ boxSizing: 'border-box', color: 'black', fontFamily: "Cairo, sans-serif" }}>
      {/* Background patterns/Watermarks */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
         <img src="https://images.unsplash.com/photo-1544367567-0f2fcb046eb9?auto=format&fit=crop&q=80&w=800" alt="watermark" className="w-[60%] object-contain grayscale" />
      </div>

      <div className="relative z-10 w-full h-full p-16 flex flex-col items-center justify-center text-center">
         <div className="mb-6 flex justify-between w-full px-12 items-center">
            <h2 className="text-3xl font-black text-primary">مجموعة الفهود</h2>
            <h2 className="text-3xl font-black text-primary">عالم الكشافة</h2>
         </div>

         <div className="w-32 h-1 bg-secondary mb-12"></div>

         <h1 className="text-6xl font-black text-[#1a1a1a] mb-6 uppercase tracking-widest">شهادة إتمام تدريب</h1>
         <h3 className="text-2xl font-bold text-gray-500 mb-16">Certificate of Completion</h3>

         <p className="text-2xl font-medium mb-4">تشهد أكاديمية التدريب المرئي أن</p>
         <h2 className="text-5xl font-black text-primary mb-4 border-b-2 border-primary pb-2 px-12">{userName || "___________________"}</h2>
         <p className="text-2xl font-medium mb-12">This certifies that the above-named scout has successfully completed</p>

         <p className="text-3xl font-black text-[#1a1a1a] mb-4 bg-gray-100 px-8 py-4 rounded-xl">{courseName}</p>
         <p className="text-xl font-bold mb-16">بإجمالي ساعات تدريب أكثف قدرها <span className="text-secondary font-black text-2xl mx-2">{totalHours}</span> ساعة.</p>

         <div className="flex justify-between w-full px-24 mt-auto">
            <div className="text-center">
               <p className="font-bold text-xl mb-4 text-gray-800">التاريخ / Date</p>
               <p className="font-black text-lg">{date}</p>
            </div>
            <div className="text-center">
               <p className="font-bold text-xl mb-4 text-gray-800">توقيع القائد / Signature</p>
               <p className="font-black text-2xl" style={{ fontFamily: "cursive" }}>Al-Fahoud HQ</p>
            </div>
            <div className="text-center">
               <p className="font-bold text-xl mb-4 text-gray-800">رقم الشهادة / Serial ID</p>
               <p className="font-black text-lg font-mono">{serialNumber}</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Certificate;
