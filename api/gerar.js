// Funcao de servidor da Vercel: a chave do Gemini fica apenas aqui.
const MODELO = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const TAMANHO_MAXIMO_TEMA = 120;

const getPrompt = (tema) => `Gere um mapa mental sobre o tema "${tema}".
Sua resposta deve ser **exclusivamente** um objeto JSON válido, sem nenhum texto antes ou depois.
O JSON deve ter duas chaves principais: "mapa" e "resumo".

1. A chave "mapa" deve conter um objeto JSON com "nodes" e "edges".
   - Os "nodes" devem ser um array de objetos. Cada objeto DEVE ter: "id", "position": {"x": number, "y": number}, "data": {"label": string, "descricao": string}.
   - Os "edges" devem ser um array de objetos conectando os nós.

2. A chave "resumo" deve ser uma string contendo um resumo conciso e geral sobre o tema "${tema}" (máximo 3-4 frases).
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ erro: 'Método não permitido.' });
  }

  const tema = typeof req.body?.tema === 'string' ? req.body.tema.trim() : '';
  if (!tema || tema.length > TAMANHO_MAXIMO_TEMA) {
    return res.status(400).json({ erro: `Informe um tema com até ${TAMANHO_MAXIMO_TEMA} caracteres.` });
  }

  const chave = process.env.GEMINI_API_KEY;
  if (!chave) {
    console.error('GEMINI_API_KEY não configurada');
    return res.status(500).json({ erro: 'Serviço não configurado.' });
  }

  try {
    const resposta = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODELO}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave },
        body: JSON.stringify({
          contents: [{ parts: [{ text: getPrompt(tema) }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      },
    );
    if (!resposta.ok) throw new Error(`Gemini respondeu ${resposta.status}`);

    const corpo = await resposta.json();
    const texto = corpo.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    const dados = JSON.parse(texto.replace(/^```json\s*/, '').replace(/```\s*$/, ''));
    if (!Array.isArray(dados.mapa?.nodes)) throw new Error('Resposta sem nós');

    return res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao gerar o mapa:', erro.message);
    return res.status(502).json({ erro: 'Não foi possível gerar o mapa. Tente novamente.' });
  }
}
