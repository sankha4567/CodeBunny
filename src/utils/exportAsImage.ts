export default async function exportAsImage(node: HTMLElement) {
  if (!node) return;

  try {
    const { toPng } = await import("html-to-image");

    // wait a bit to ensure fonts/styles are loaded
    await new Promise((r) => setTimeout(r, 300));

    const dataUrl = await toPng(node, {
      cacheBust: true,
      pixelRatio: 2, // higher resolution
      backgroundColor: "white", // ensure full background is captured
      style: {
        margin: "0",
        padding: "0",
        overflow: "visible", // capture hidden content too
      },
    });

    const link = document.createElement("a");
    link.download = "code.png";
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error("Could not export as image", err);
  }
}
