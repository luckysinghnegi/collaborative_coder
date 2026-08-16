import React, { useState, useEffect } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@uiw/react-codemirror";
import socket from "../../socket/socket.js";


function CodeEditor({ currentTab, roomId }) {
  const [files, setFiles] = useState({
    html: "",
    css: "",
    js: "",
  });


  const handleCodeChange = (value) => {
    console.log("Sending:", currentTab, value);
    setFiles((prev) => ({
      ...prev,
      [currentTab]: value,
    }));

    socket.emit("code-change", {
      roomId,
      file: currentTab,
      code: value,
    });
  };

  useEffect(() => {
    socket.on("code-update", ({ file, code }) => {
      setFiles((prev) => ({
        ...prev,
        [file]: code,
      }));
    });

    return () => {
      socket.off("code-update");
    };
  }, []);

  useEffect(() => {
    socket.on("sync-code", (files) => {
      setFiles(files);
    });

    return () => {
      socket.off("sync-code");
    };
  }, []);

  const getExtension = () => {
    switch (currentTab) {
      case "html":
        return html();

      case "css":
        return css();

      case "js":
        return javascript();

      default:
        return javascript();
    }
  };

  return (
    <div style={{ height: "fit-content", width: "1265px", paddingTop: 0, paddingLeft: 0 }}>
      <CodeMirror
        value={files[currentTab]}
        height="100vh"
        extensions={[getExtension()]}
        theme={oneDark}
        onChange={handleCodeChange}
      />
    </div>
  );
}

export default CodeEditor;
