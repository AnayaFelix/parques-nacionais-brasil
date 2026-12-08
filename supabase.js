const SUPABASE_URL = 'https://afuuxnnpggrjvjarzzlo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_nm5kLRmGM3I5zpvGLn2b_g_2W650CvM';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function fetchParques() {
  try {
    const { data: dados, error } = await supabaseClient
      .from('parques')
      .select('*');

    if (error) {
      throw error;
    }

    if (typeof renderMapMarkers === 'function') {
      renderMapMarkers(dados);
    } else {
      console.warn('Função renderMapMarkers não encontrada. Dados recebidos:', dados);
    }

    return dados;
  } catch (erro) {
    console.error('Erro ao buscar parques no Supabase:', erro.message);
    return [];
  }
}

document.addEventListener('DOMContentLoaded', fetchParques);
