import { Component } from "@angular/core"
import {CardWalletComponent} from "./components/card-wallet/card-wallet.component";

@Component({
  selector: "app-home",
    imports: [
        CardWalletComponent
    ],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent {}
