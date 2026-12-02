import { BaseApi } from "../../../apis/baseApi/baseApi";

export class TicketsServices extends BaseApi {
    constructor() {
        super("ticket");
    }
}

export const ticketsServices = new TicketsServices();