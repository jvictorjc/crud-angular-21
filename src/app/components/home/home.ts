import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { EnviaFormulario } from '../../services/envia-formulario';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private enviaFormularioService = inject(EnviaFormulario);
  meuBooleano = false;
  deveMostrar = false;
  name = "Teste";
  name1 = "Joao";
  items = ["123", "Joao", "teste"]
  listItems = [{id: "1"}, {id: "2"}]

  @Input("name") minhaPropsDeFora!: string;

  @Output() emitindoValorName = new EventEmitter<string>();

  atualizaBooleano(valor: boolean){
    this.meuBooleano = valor;
  }

  submit(){
    this.emitindoValorName.emit(this.name);
    this.enviaFormularioService.enviaInformacaoParaBackend("Enviando informação!")
  }

}
