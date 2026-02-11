import { useEffect } from "react";

export default function BoardPage() {
  useEffect(() => {
    // 1) Load the board stylesheet (public/board/style.css)
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/board/style.css";
    document.head.appendChild(link);

    // 2) Load the board script (public/board/app.js)
    const script = document.createElement("script");
    script.src = "/board/app.js";
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup when navigating away
      document.head.removeChild(link);
      document.body.removeChild(script);

      // Optional: clear board DOM so it doesn't duplicate if you come back
      const root = document.getElementById("board-root");
      if (root) root.innerHTML = "";
    };
  }, []);

  // IMPORTANT: your board code expects this id
  return <div id="board-root" />;
}
