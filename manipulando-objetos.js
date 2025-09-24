const curso = {
  titulo: "JavaScript Intermediário",
  estudantes: [
    { nome: "Ana", progresso: 85 },
    { nome: "Carlos", progresso: 40 },
    { nome: "Juliana", progresso: 72 },
    { nome: "Pedro", progresso: 60 }
  ],
  gerarRelatorio: function gerarRelatorio(){
    soma = 0;
    for(const info in this.estudantes){
        if (this.estudantes[info].progresso >= 70){
            console.log(`Estudante: ${this.estudantes[info].nome}, Progesso: ${this.estudantes[info].progresso}% Situação: Aprovado`);
        }else{
            console.log(`Estudante: ${this.estudantes[info].nome}, Progesso: ${this.estudantes[info].progresso}% Situação: Em andamento`);
        }
            soma += this.estudantes[info].progresso;
    }
    numero = Object.entries(this.estudantes).length;
    console.log(`Total de estudantes: ${numero}`);
    console.log(`Media geral da turma: ${soma / numero}`);
  },
};

curso.gerarRelatorio();