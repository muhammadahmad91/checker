export async function analyzeText(text: string) {
  const res = await fetch("/api/analyze", {
    method: "POST",
    body: JSON.stringify({ text }),
  });

  return res.json();
}