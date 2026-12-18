export function GET() {
  return new Response(
    [
      "Contact: mailto:support@messagelab.tech",
      "Preferred-Languages: en, bn",
    ].join("\n") + "\n",
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=86400",
      },
    },
  );
}