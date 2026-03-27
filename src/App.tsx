import { useEffect, useState } from "react";
import "./App.css";

const imageUrls: string[] = [
  "https://picsum.photos/id/1005/400/400",
  "https://picsum.photos/id/1011/400/400",
  "https://picsum.photos/id/1012/400/400",
  "https://picsum.photos/id/1013/400/400",
  "https://picsum.photos/id/1014/400/400",
  "https://picsum.photos/id/1015/400/400",
  "https://picsum.photos/id/1016/400/400",
  "https://picsum.photos/id/1018/400/400",
  "https://picsum.photos/id/1020/400/400",
  "https://picsum.photos/id/1024/400/400",
  "https://picsum.photos/id/1025/400/400",
  "https://picsum.photos/id/1027/400/400",
  "https://picsum.photos/id/1033/400/400",
  "https://picsum.photos/id/1035/400/400",
  "https://picsum.photos/id/1037/400/400",
  "https://picsum.photos/id/1041/400/400",
  "https://picsum.photos/id/1047/400/400",
  "https://picsum.photos/id/1050/400/400",
  "https://picsum.photos/id/1052/400/400",
  "https://picsum.photos/id/1053/400/400"
];

const themes: string[] = ["dark", "pastel", "sunset", "cyber"];

type Position = {
  top: string;
  left: string;
  delay: string;
};

function shuffle(array: string[]): string[] {
  return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePositions(count: number): Position[] {
  return Array.from({ length: count }, () => ({
    top: `${Math.random() * 85}%`,
    left: `${Math.random() * 85}%`,
    delay: `${Math.random() * 2}s`
  }));
}

function App() {
  const [images, setImages] = useState<string[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [theme, setTheme] = useState<string>(randomItem(themes));

  useEffect(() => {
    const shuffled = shuffle(imageUrls);
    setImages(shuffled);
    setPositions(generatePositions(shuffled.length));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const shuffled = shuffle(imageUrls);
      setImages(shuffled);
      setPositions(generatePositions(shuffled.length));
      setTheme(randomItem(themes));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`container ${theme}`}>
      {images.slice(0, 20).map((url, index) => (
        <img
          key={index}
          src={url}
          className="floating-image"
          style={{
            top: positions[index]?.top,
            left: positions[index]?.left,
            animationDelay: positions[index]?.delay
          }}
          alt="gallery"
        />
      ))}
    </div>
  );
}

export default App;