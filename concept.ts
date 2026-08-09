# Forma 3D — Gemini (mesmo contrato operacional do ERP 44.9)
# Configure em Netlify > Site configuration > Environment variables.
# NUNCA salve chaves reais neste arquivo ou em qualquer arquivo público do repositório.

# Preferencial: todas as chaves gratuitas em uma única variável, separadas por vírgula.
GEMINI_API_KEYS=

# Modelos em ordem de tentativa. O padrão replica o ERP.
GEMINI_MODELOS=gemini-2.5-flash,gemini-2.5-flash-lite

# Tratativas de indisponibilidade replicadas do ERP.
MAX_CHAVES_POR_MODELO_ALTA_DEMANDA=1
MAX_CHAVES_POR_MODELO_REDE=2
MAX_CHAVES_POR_MODELO_SERVIDOR=1
CIRCUIT_BREAKER_SERVIDOR_SEGUNDOS=10

# Compatibilidade opcional com configuração antiga do site:
GEMINI_API_KEY_1=
GEMINI_API_KEY_2=
GEMINI_API_KEY_3=
GEMINI_API_KEY_4=
GEMINI_API_KEY_5=
GEMINI_API_KEY=
