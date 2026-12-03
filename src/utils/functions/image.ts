// Coloca um fundo sólido logo depois da tag <svg>, atrás de todo o desenho
export const addSvgBackground = (svg: string, color: string): string =>
  svg.replace(/<svg\b[^>]*>/, (openTag) => `${openTag}<rect width="100%" height="100%" fill="${color}"/>`);

// Define largura e altura na tag raiz para o navegador desenhar o SVG no tamanho pedido
const setSvgSize = (svg: string, width: number, height: number): string =>
  svg.replace(/<svg\b/, `<svg width="${width}" height="${height}"`);

export const svgToPngBlob = (svg: string, width: number, height: number): Promise<Blob> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([setSvgSize(svg, width, height)], { type: "image/svg+xml" }));
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas indisponível"));
        return;
      }
      context.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Falha ao gerar o PNG"))), "image/png");
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Falha ao carregar o SVG"));
    };

    image.src = url;
  });
