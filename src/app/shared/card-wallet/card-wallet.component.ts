import { Component, Input } from "@angular/core"
import { Avatar } from "primeng/avatar"
import { Image } from "primeng/image"

@Component({
  selector: "app-card-wallet",
  imports: [Avatar, Image],
  templateUrl: "./card-wallet.component.html",
  styleUrl: "./card-wallet.component.scss",
})
export class CardWalletComponent {
  @Input()
  public titleCard: string = ""

  @Input()
  public priceCard: string = ""

  @Input()
  public iconCard: string = ""
}
