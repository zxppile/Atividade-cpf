const banco = [
    {
      cpf: "111.111.111-11",
      nome: "Ana",
      sobrenome: "Silva",
      cidade: "São Paulo",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site1.com"
    },
    {
      cpf: "222.222.222-22",
      nome: "Bruno",
      sobrenome: "Souza",
      cidade: "Rio de Janeiro",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site2.com"
    },
    {
      cpf: "333.333.333-33",
      nome: "Carla",
      sobrenome: "Mendes",
      cidade: "Belo Horizonte",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site3.com"
    },
    {
      cpf: "444.444.444-44",
      nome: "Daniel",
      sobrenome: "Almeida",
      cidade: "Curitiba",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site4.com"
    },
    {
      cpf: "555.555.555-55",
      nome: "Eduarda",
      sobrenome: "Lima",
      cidade: "Recife",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site5.com"
    },
    {
      cpf: "666.666.666-66",
      nome: "Felipe",
      sobrenome: "Costa",
      cidade: "Fortaleza",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site6.com"
    },
    {
      cpf: "777.777.777-77",
      nome: "Gustavo",
      sobrenome: "Pereira",
      cidade: "Porto Alegre",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site7.com"
    },
    {
      cpf: "888.888.888-88",
      nome: "Helena",
      sobrenome: "Rodrigues",
      cidade: "Brasília",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site8.com"
    },
    {
      cpf: "999.999.999-99",
      nome: "Igor",
      sobrenome: "Fernandes",
      cidade: "Manaus",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site9.com"
    },
    {
      cpf: "000.000.000-00",
      nome: "Juliana",
      sobrenome: "Barbosa",
      cidade: "Salvador",
      pais: "Brasil",
      imagem: "🖼️",
      link: "https://site10.com"
    }
  ];
  
  function buscarPessoa() {
    const identificador = document.getElementById('cpf').value.trim();
    const pessoa = banco.find(p => p.cpf === identificador);
  
    if (pessoa) {
      document.getElementById('imagem').innerHTML = pessoa.imagem;
      document.getElementById('nome').innerHTML = pessoa.nome;
      document.getElementById('sobrenome').innerHTML = pessoa.sobrenome;
      document.getElementById('cidade').innerHTML = pessoa.cidade;
      document.getElementById('pais').innerHTML = pessoa.pais;
      document.getElementById('link').innerHTML = `<a href="${pessoa.link}" target="_blank">Visite o site</a>`;
    } else {
      alert("CPF não encontrado.");
      // Limpar campos
      ['imagem', 'nome', 'sobrenome', 'cidade', 'pais', 'link'].forEach(id => {
        document.getElementById(id).innerHTML = '';
      });
    }
  }
  