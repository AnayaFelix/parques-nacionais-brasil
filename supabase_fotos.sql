-- =====================================================================
-- supabase_fotos.sql
-- Acrescenta os campos de foto na tabela `parques`
--
-- COMO USAR:
--   Painel do Supabase -> SQL Editor -> New query -> colar -> Run.
--   Pode rodar mais de uma vez sem erro.
--
-- Por que quatro campos e nao so a URL:
--   usar foto de outra pessoa exige dar credito. Guardando autor,
--   licenca e origem junto da URL, o site consegue exibir o credito
--   sozinho, e a gente nunca perde a procedencia da imagem.
-- =====================================================================

alter table public.parques add column if not exists imagem_url      text;
alter table public.parques add column if not exists imagem_credito  text;
alter table public.parques add column if not exists imagem_licenca  text;
alter table public.parques add column if not exists imagem_fonte    text;

comment on column public.parques.imagem_url is
    'Endereco direto da foto de capa (tem que terminar em .jpg, .jpeg, .png ou .webp).';
comment on column public.parques.imagem_credito is
    'Quem fez a foto, no formato "Nome do fotografo / ICMBio".';
comment on column public.parques.imagem_licenca is
    'Licenca ou base de uso, por exemplo "Uso educacional - IN 12/2025 ICMBio" ou "CC BY-SA 4.0".';
comment on column public.parques.imagem_fonte is
    'Endereco da PAGINA de onde a foto saiu (nao o arquivo). Serve de comprovante.';


-- ---------------------------------------------------------------------
-- EXEMPLO de como preencher um parque (troque pelos dados reais):
-- ---------------------------------------------------------------------
-- update public.parques set
--     imagem_url     = 'https://.../foto.jpg',
--     imagem_credito = 'Fulano de Tal / ICMBio',
--     imagem_licenca = 'Uso educacional - IN 12/2025 ICMBio',
--     imagem_fonte   = 'https://www.gov.br/icmbio/...'
-- where id = 26;


-- ---------------------------------------------------------------------
-- CONFERENCIA: quantos parques ja tem foto e quantos faltam
-- ---------------------------------------------------------------------
select
    count(*) filter (where imagem_url is not null and imagem_url <> '') as com_foto,
    count(*) filter (where imagem_url is null or imagem_url = '')       as sem_foto,
    count(*)                                                            as total
from public.parques;


-- ---------------------------------------------------------------------
-- LISTA dos que ainda faltam, agrupada por responsavel
-- ---------------------------------------------------------------------
select responsavel, id, nome
from public.parques
where imagem_url is null or imagem_url = ''
order by responsavel, nome;


-- ---------------------------------------------------------------------
-- TRAVA DE SEGURANCA (opcional, mas recomendada)
-- Impede cadastrar uma foto sem credito. Assim ninguem esquece.
-- ---------------------------------------------------------------------
-- alter table public.parques add constraint foto_precisa_de_credito
--     check (imagem_url is null or imagem_credito is not null);
