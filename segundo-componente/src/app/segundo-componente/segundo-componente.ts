import { Component } from '@angular/core';

@Component({
  selector: 'app-segundo-componente',
  imports: [],
  templateUrl: './segundo-componente.html',
  styleUrl: './segundo-componente.css'
})
export class SegundoComponente {


  //Mensagem da função
  mensagem(){
    alert('Tu é BIXA!!!!!!')

  }
   porra(){
    alert('USE DROGAS')
    
  }
}
