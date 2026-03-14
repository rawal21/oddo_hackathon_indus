import expressAsyncHandler from "express-async-handler";
import * as locationService from "./locations.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const getByWarehouse = expressAsyncHandler(async (req: Request, res: Response) => {
    const { warehouseId } = req.params;
    const locations = await locationService.getLocationsByWarehouse(warehouseId);
    res.send(createResponse(locations, "Locations fetched successfully"));
});

export const createLocation = expressAsyncHandler(async (req: Request, res: Response) => {
    const location = await locationService.createLocation(req.body);
    res.send(createResponse(location, "Location created successfully"));
});

export const updateLocation = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const location = await locationService.updateLocation(id, req.body);
    res.send(createResponse(location, "Location updated successfully"));
});

export const getAllLocations = expressAsyncHandler(async (req: Request, res: Response) => {
    const locations = await locationService.getAllLocations();
    res.send(createResponse(locations, "All locations fetched successfully"));
});

export const deleteLocation = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await locationService.deleteLocation(id);
    res.send(createResponse(null, "Location deleted successfully"));
});
