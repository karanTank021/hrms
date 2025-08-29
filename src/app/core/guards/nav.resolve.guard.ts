import { inject } from "@angular/core"
import { NavService } from "../services/nav.service"

export const NavResolve = async () => await inject(NavService).getNavigations();