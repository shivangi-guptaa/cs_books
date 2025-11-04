import { useState } from "react";

const Settings = () => {
  const [fontSize, setFontSize] = useState(16);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Accessibility Settings
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Font Size:</label>
          <div className="flex space-x-3">
            <button
              className="bg-gray-200 px-3 py-1 rounded"
              onClick={() => setFontSize(fontSize - 2)}
            >
              A-
            </button>
            <span className="font-medium">{fontSize}px</span>
            <button
              className="bg-gray-200 px-3 py-1 rounded"
              onClick={() => setFontSize(fontSize + 2)}
            >
              A+
            </button>
          </div>
        </div>

        <div className="mt-6">
          <p style={{ fontSize: `${fontSize}px` }}>
            This is how text will appear when reading PDFs or notes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
