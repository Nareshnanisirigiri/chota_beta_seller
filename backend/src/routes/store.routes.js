const express = require("express");
const {
  getStores,
  getStoreById,
  createStore,
  updateStore,
  toggleStoreStatus,
  updateStoreConfig,
  deleteStore
} = require("../controllers/store.controller");

const storeRouter = express.Router();

storeRouter.get("/", getStores);
storeRouter.post("/", createStore);
storeRouter.get("/:id", getStoreById);
storeRouter.put("/:id", updateStore);
storeRouter.put("/:id/status", toggleStoreStatus);
storeRouter.put("/:id/config", updateStoreConfig);
storeRouter.delete("/:id", deleteStore);

module.exports = {
  storeRouter,
};
