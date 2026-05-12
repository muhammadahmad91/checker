"use client";

export default function UploadBox({ value, setValue }: any) {
  return (
    <textarea
      className="w-full h-64 p-4 bg-zinc-900 border border-zinc-700 rounded-lg outline-none"
      placeholder="Paste your assignment here..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}