// Adicione esta importação no topo do arquivo:
import { salvar, ler, lerMesmoExpirado, CHAVES } from '../storage/cache';
 
// Substitua o useEffect de carregarAutor por este:
useEffect(() => {
  async function carregarAutor() {
    try {
      // 1. Verifica cache do usuário específico
      const chaveUsuario = CHAVES.USUARIO(post.userId);
      const cacheUsuario = await ler(chaveUsuario);
 
      if (cacheUsuario) {
        setUsuario(cacheUsuario);
        setLoading(false);
        return;
      }
 
      // 2. Cache vazio ou expirado — busca na API
      const dados = await getUsuarioPorId(post.userId);
      setUsuario(dados);
      await salvar(chaveUsuario, dados); // TTL de 5 min
 
    } catch (e) {
      // 3. Tenta cache expirado antes de desistir
      const chaveUsuario = CHAVES.USUARIO(post.userId);
      const cacheAntigo  = await lerMesmoExpirado(chaveUsuario);
      if (cacheAntigo) {
        setUsuario(cacheAntigo);
      } else {
        console.warn('Autor indisponível:', e.message);
      }
    } finally {
      setLoading(false);
    }
  }
  carregarAutor();
}, [post.userId]);

