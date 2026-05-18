import jsPDF from "jspdf";

const fmt = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export interface PdfEstimate {
  subtotals: {
    presidium: number;
    ceremony: number;
    guestTables: number;
    photoZone: number;
    welcome: number;
    ceilings: number;
    furniture: number;
  };
  activeZones: Record<string, boolean>;
  grandTotal: number;
}

const ZONE_LABELS: Record<string, string> = {
  presidium: "Президиум (стол молодых)",
  ceremony: "Выездная церемония",
  guestTables: "Столы гостей",
  photoZone: "Фотозона",
  welcome: "Велком зона",
  ceilings: "Потолки",
  furniture: "Аренда мебели",
};

export function generateEstimatePdf(estimate: PdfEstimate): Blob {
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const W = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 20;

  const loadFont = () => {
    doc.setFont("helvetica");
  };

  loadFont();

  doc.setFillColor(15, 10, 12);
  doc.rect(0, 0, W, 42, "F");

  doc.setTextColor(220, 80, 130);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Ksenia Klimina", margin, y + 8);

  doc.setTextColor(180, 140, 155);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("SVADEBNYI DEKORATOR · UFA", margin, y + 16);

  doc.setTextColor(240, 240, 240);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("SMETA DEKORACII", margin, y + 26);

  const today = new Date().toLocaleDateString("ru-RU");
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(160, 130, 140);
  doc.text(today, W - margin, y + 26, { align: "right" });

  y = 52;

  doc.setDrawColor(200, 70, 120);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(50, 30, 40);
  doc.text("ZONA", margin, y);
  doc.text("STOIMOST", W - margin, y, { align: "right" });
  y += 5;

  doc.setDrawColor(220, 180, 200);
  doc.setLineWidth(0.2);
  doc.line(margin, y, W - margin, y);
  y += 6;

  const activeKeys = Object.keys(estimate.activeZones).filter(k => estimate.activeZones[k]);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  activeKeys.forEach((key, i) => {
    const val = estimate.subtotals[key as keyof typeof estimate.subtotals] || 0;
    const label = ZONE_LABELS[key] || key;

    if (i % 2 === 0) {
      doc.setFillColor(252, 248, 250);
      doc.rect(margin - 2, y - 4, W - margin * 2 + 4, 8, "F");
    }

    doc.setTextColor(60, 40, 50);
    doc.text(label, margin, y);
    doc.setTextColor(180, 50, 100);
    doc.setFont("helvetica", "bold");
    doc.text(fmt(val), W - margin, y, { align: "right" });
    doc.setFont("helvetica", "normal");
    y += 10;
  });

  y += 4;
  doc.setDrawColor(200, 70, 120);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  y += 8;

  doc.setFillColor(250, 240, 245);
  doc.rect(margin - 2, y - 5, W - margin * 2 + 4, 14, "F");

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(50, 30, 40);
  doc.text("ITOGO:", margin, y + 4);

  doc.setFontSize(16);
  doc.setTextColor(200, 50, 110);
  doc.text(fmt(estimate.grandTotal), W - margin, y + 4, { align: "right" });

  y += 22;

  doc.setFontSize(7.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(140, 110, 125);
  const note1 = "* Raschet yavlyaetsya predvaritelnym. Tochnaya stoimost zavisit ot ploschadki, referensov i sostava proekta.";
  const note2 = "* Montazh, demontazh i dostavka schitayutsya otdelno: ot 10% (malye proekty) do 40% (bolshie obemy, nochnoy montazh).";
  const lines1 = doc.splitTextToSize(note1, W - margin * 2);
  const lines2 = doc.splitTextToSize(note2, W - margin * 2);
  doc.text(lines1, margin, y);
  y += lines1.length * 4 + 2;
  doc.text(lines2, margin, y);

  y += lines2.length * 4 + 10;

  doc.setDrawColor(220, 180, 200);
  doc.setLineWidth(0.2);
  doc.line(margin, y, W - margin, y);
  y += 6;

  doc.setFontSize(8);
  doc.setTextColor(180, 130, 150);
  doc.text("Ksenia Klimina · Dekorator · Ufa", W / 2, y, { align: "center" });
  y += 5;
  doc.text("+7 (996) 104-09-63  |  @ksenia_klimina_decor", W / 2, y, { align: "center" });

  return doc.output("blob");
}

export function downloadEstimatePdf(estimate: PdfEstimate): void {
  const blob = generateEstimatePdf(estimate);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "smeta-dekor-klimina.pdf";
  a.click();
  URL.revokeObjectURL(url);
}

export function estimatePdfBase64(estimate: PdfEstimate): string {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 20;

  doc.setFont("helvetica");
  doc.setFillColor(15, 10, 12);
  doc.rect(0, 0, W, 42, "F");
  doc.setTextColor(220, 80, 130);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Ksenia Klimina", margin, y + 8);
  doc.setTextColor(180, 140, 155);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("SVADEBNYI DEKORATOR · UFA", margin, y + 16);
  doc.setTextColor(240, 240, 240);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("SMETA DEKORACII", margin, y + 26);
  const today = new Date().toLocaleDateString("ru-RU");
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(160, 130, 140);
  doc.text(today, W - margin, y + 26, { align: "right" });

  y = 52;
  doc.setDrawColor(200, 70, 120);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(50, 30, 40);
  doc.text("ZONA", margin, y);
  doc.text("STOIMOST", W - margin, y, { align: "right" });
  y += 5;
  doc.setDrawColor(220, 180, 200);
  doc.setLineWidth(0.2);
  doc.line(margin, y, W - margin, y);
  y += 6;

  const activeKeys = Object.keys(estimate.activeZones).filter(k => estimate.activeZones[k]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  activeKeys.forEach((key, i) => {
    const val = estimate.subtotals[key as keyof typeof estimate.subtotals] || 0;
    const label = ZONE_LABELS[key] || key;
    if (i % 2 === 0) {
      doc.setFillColor(252, 248, 250);
      doc.rect(margin - 2, y - 4, W - margin * 2 + 4, 8, "F");
    }
    doc.setTextColor(60, 40, 50);
    doc.text(label, margin, y);
    doc.setTextColor(180, 50, 100);
    doc.setFont("helvetica", "bold");
    doc.text(fmt(val), W - margin, y, { align: "right" });
    doc.setFont("helvetica", "normal");
    y += 10;
  });

  y += 4;
  doc.setDrawColor(200, 70, 120);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  y += 8;

  doc.setFillColor(250, 240, 245);
  doc.rect(margin - 2, y - 5, W - margin * 2 + 4, 14, "F");
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(50, 30, 40);
  doc.text("ITOGO:", margin, y + 4);
  doc.setFontSize(16);
  doc.setTextColor(200, 50, 110);
  doc.text(fmt(estimate.grandTotal), W - margin, y + 4, { align: "right" });

  y += 22;
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(140, 110, 125);
  const note1 = "* Raschet yavlyaetsya predvaritelnym. Tochnaya stoimost zavisit ot ploschadki, referensov i sostava proekta.";
  const note2 = "* Montazh, demontazh i dostavka schitayutsya otdelno: ot 10% (malye proekty) do 40% (bolshie obemy, nochnoy montazh).";
  const lines1 = doc.splitTextToSize(note1, W - margin * 2);
  const lines2 = doc.splitTextToSize(note2, W - margin * 2);
  doc.text(lines1, margin, y);
  y += lines1.length * 4 + 2;
  doc.text(lines2, margin, y);
  y += lines2.length * 4 + 10;

  doc.setDrawColor(220, 180, 200);
  doc.setLineWidth(0.2);
  doc.line(margin, y, W - margin, y);
  y += 6;
  doc.setFontSize(8);
  doc.setTextColor(180, 130, 150);
  doc.text("Ksenia Klimina · Dekorator · Ufa", W / 2, y, { align: "center" });
  y += 5;
  doc.text("+7 (996) 104-09-63  |  @ksenia_klimina_decor", W / 2, y, { align: "center" });

  return doc.output("datauristring").split(",")[1];
}
