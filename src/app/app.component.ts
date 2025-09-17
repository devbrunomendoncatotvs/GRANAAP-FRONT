import { Component, Input } from "@angular/core"
import { RouterOutlet } from "@angular/router"
import { SidebarComponent } from "./shared/sidebar/sidebar.component"
import { CardWalletComponent } from "./pages/home/components/card-wallet/card-wallet.component"
import {HomeComponent} from './pages/home/home.component';

@Component({
  selector: "app-root",
  imports: [RouterOutlet, SidebarComponent, CardWalletComponent, HomeComponent],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
}
