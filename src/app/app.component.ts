import { Component, Input } from "@angular/core"
import { RouterOutlet } from "@angular/router"
import { SidebarComponent } from "./shared/sidebar/sidebar.component"
import { CardWalletComponent } from "./shared/card-wallet/card-wallet.component"

@Component({
  selector: "app-root",
  imports: [RouterOutlet, SidebarComponent, CardWalletComponent],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  @Input() titleCard: string = ""
  title = "granapp"
}
