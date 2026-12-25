import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import BackgroundDecor from "./components/BackgroundDecor";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizScreen from "./components/QuizScreen";
import { buildQuiz } from "./utils/shuffle";
import ResultScreen from "./components/ResultScreen";
import CareerScreen from "./components/CareerScreen";
import FutureScreen from "./components/FutureScreen";
import { QUESTIONS } from "./data/questions";
import { calculateResults } from "./utils/scoring";

const emptyAnswers = () => Array(QUESTIONS.length).fill(null);

export default function App() {
  // Các màn hình: welcome → quiz → result → careers → future
  const [screen, setScreen] = useState("welcome");
  const [quiz, setQuiz] = useState(buildQuiz);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [current, setCurrent] = useState(0);
  const [careerTab, setCareerTab] = useState(null);
  const [favorites, setFavorites] = useState([]); // Không giới hạn số nghề yêu thích

  const finished = answers.every((a) => a !== null);
  const results = useMemo(
    () => (finished ? calculateResults(answers, quiz) : null),
    [answers, finished, quiz],
  );

  // Cuộn lên đầu trang mỗi khi đổi màn hình
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  const go = (next) => setScreen(next);

  const startQuiz = () => {
    setCurrent(0);
    go("quiz");
  };

  const restart = () => {
    setQuiz(buildQuiz());
    setAnswers(emptyAnswers());
    setCurrent(0);
    setCareerTab(null);
    setFavorites([]);
    go("quiz");
  };

  const selectAnswer = (qIndex, optIndex) =>
    setAnswers((prev) => prev.map((a, i) => (i === qIndex ? optIndex : a)));

  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const openCareers = (tab) => {
    setCareerTab(tab ?? results?.[0]?.id ?? "leader");
    go("careers");
  };

  // Chặn truy cập màn hình kết quả khi chưa làm xong
  const safeScreen =
    !finished && ["result", "careers", "future"].includes(screen)
      ? "quiz"
      : screen;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundDecor />
      <Header
        screen={safeScreen}
        finished={finished}
        onHome={() => go("welcome")}
        onNavigate={(s) => (s === "careers" ? openCareers(careerTab) : go(s))}
      />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        <div key={safeScreen} className="animate-fade-up">
          {safeScreen === "welcome" && (
            <WelcomeScreen
              onStart={startQuiz}
              hasProgress={answers.some((a) => a !== null)}
              finished={finished}
              onSeeResult={() => go("result")}
            />
          )}
          {safeScreen === "quiz" && (
            <QuizScreen
              questions={quiz}
              answers={answers}
              current={current}
              setCurrent={setCurrent}
              onSelect={selectAnswer}
              onFinish={() => go("result")}
            />
          )}
          {safeScreen === "result" && results && (
            <ResultScreen
              results={results}
              onExplore={openCareers}
              onFuture={() => go("future")}
            />
          )}
          {safeScreen === "careers" && results && (
            <CareerScreen
              results={results}
              tab={careerTab ?? results[0].id}
              setTab={setCareerTab}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onFuture={() => go("future")}
            />
          )}
          {safeScreen === "future" && results && (
            <FutureScreen
              results={results}
              favorites={favorites}
              onReview={() => go("result")}
              onExploreOther={() => {
                // Gợi ý mở nhóm nghề khác với nhóm nổi bật nhất
                openCareers(results[1]?.id);
              }}
              onRestart={restart}
            />
          )}
        </div>
      </main>

      <footer className="relative z-10 pb-6 text-center text-xs text-violet-400 sm:text-sm">
        Kết quả chỉ mang tính tham khảo · Không đăng nhập · Không thu thập thông
        tin cá nhân
      </footer>
    </div>
  );
}