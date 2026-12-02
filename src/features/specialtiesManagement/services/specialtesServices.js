import { BaseApi } from "../../../apis/baseApi/baseApi";
class SpecialtesServices extends BaseApi {
    constructor() {
        super("queues")
    }
}
export const Specialtes = new SpecialtesServices()