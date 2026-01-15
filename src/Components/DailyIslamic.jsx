import "../Components/DailyIslamic.css";
import { FaBookOpen } from "react-icons/fa";


export default function DailyIslamic() {
  return (
    <div className="daily-wrapper">

      {/* Hadith */}
      <div className="daily-card">
        <div className="circle">
          <FaBookOpen />
        </div>

        <h2>Hadith of the Day</h2>
        <p className="meta">
          Hadith <br /> Mishkat ul Masabih #1957
        </p>

        <p className="urdu">
          رسول اللہ ﷺ نے فرمایا:
          <br />
          "جنت کے آٹھ دروازے ہیں، ان میں سے ایک دروازے
          کا نام ریان ہے، اس میں سے صرف روزہ دار ہی داخل ہوں گے۔"
        </p>
      </div>

      {/* Ayat */}
      <div className="daily-card">
        <div className="circle">
          <FaBookOpen />
        </div>

        <h2>Ayat of the Day</h2>
        <p className="meta">
          Verse <br /> Surah al baqara [2-183]
        </p>

        <p className="arabic">
          يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ
          كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ
          لَعَلَّكُمْ تَتَّقُونَ
        </p>

        <div className="line"></div>

        <p className="urdu">
          اے ایمان والو! تم پر روزے فرض کر دیے گئے ہیں،
          جس طرح تم سے پہلے لوگوں پر فرض کیے گئے تھے،
          تاکہ تمہارے اندر تقویٰ پیدا ہو۔
        </p>
      </div>

    </div>
  );
}


