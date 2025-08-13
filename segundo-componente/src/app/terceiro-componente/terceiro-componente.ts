import { Component } from '@angular/core';

@Component({
  selector: 'app-terceiro-componente',
  imports: [],
  templateUrl: './terceiro-componente.html',
  styleUrl: './terceiro-componente.css'
})
export class TerceiroComponente {

  //variavel da imagem
imagem:string = 'comendopapel.png';

//função p/ alterar imagem
AlterarImagem(){
if (this.imagem === 'comendopapel.png'){
  this.imagem = 'oculos.png';
}else(this.imagem = 'comendopapel.png')
}

pics:string = 'sorriso.png';
ImagemAlterar(){
if (this.pics === 'sorriso.png'){
  this.pics = 'muque.png';
}else(this.pics = 'sorriso.png')
}

}
