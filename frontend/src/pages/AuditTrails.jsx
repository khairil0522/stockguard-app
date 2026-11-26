import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import AuditTrailTable from "../components/audittrail/AuditTrailTable";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";
import { useAuth } from "../context/AuthContext";
import AuditTrailDetail from "../components/audittrail/AuditTrailDetails";

const auditLogs = [
  {
    "id": "cf494cf5-4e81-49da-b324-889cfba61b28",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "a44b37fb-9ffa-45e5-a645-24c16c1ff4b7",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "6898bd54-a935-42d7-b409-e85dfd60d4dd"
  },
  {
    "id": "9af3655b-ec44-4c6e-9860-5d8b33d427ef",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPDATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "6898bd54-a935-42d7-b409-e85dfd60d4dd"
  },
  {
    "id": "d3f31afa-f699-46e3-83bf-3910daaf9102",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "1c6d3f34-489c-47b6-87e3-b024cda3efe1",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DEACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "ac816770-8063-49b6-922e-5620ae2d7519",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "993e7309-e41c-4dca-93fe-f59600169e1e",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPLOAD_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "a6dd4c2f-8d5a-4e48-bab3-d7c6a5b65185",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DELETE_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "1a0675cc-3ae5-4b30-a4eb-d7da825800b9",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "a0d6a4e0-bad0-44e5-bcef-57e7f40c0dfe",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "c53b43d1-ab53-48a8-80f6-70ed170332e9",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "47528940-5bc1-4381-93ba-43a0d9fcd4b2"
  },
  {
    "id": "c72b5c9f-c513-46e6-8e71-4db525779024",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CANCEL_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "47528940-5bc1-4381-93ba-43a0d9fcd4b2"
  },
  {
    "id": "d7576299-44f8-44a7-8ce0-1daeaf21378e",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "d72b216e-3d4d-4377-b2fb-e5e96269f755"
  },
  {
    "id": "0a2dc39d-ff1b-488e-82a4-d5e28467c196",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CONFIRM_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "d72b216e-3d4d-4377-b2fb-e5e96269f755"
  },
  {
    "id": "1e5beba9-0427-42a3-a641-d9f38ffc4067",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "GRANT_PERMISSION",
    "entity_type": "ROLE",
    "entity_id": "8f881f9d-b000-40e1-ac3f-96c63983fc41"
  },
  {
    "id": "baab38bb-ac03-4e53-853d-398641b58e10",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "REVOKE_PERMISSION",
    "entity_type": "ROLE",
    "entity_id": "8f881f9d-b000-40e1-ac3f-96c63983fc41"
  },
  {
    "id": "1ec311e9-a4f5-432c-8f75-9e86010bd283",
    "actor_type": "USER",
    "user_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72",
    "event_type": "ACTIVITY",
    "action": "REGISTER_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "e3dd9253-14c6-4c70-86b6-76fb20af4267",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "78a76765-88bc-4ce8-b06c-cd3087c8d328",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPDATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "53edf3c3-6bb6-4c59-a7dd-48e5604d008b",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "d988d688-7355-4653-8260-f03c3552cc5b",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "6e95d95e-4541-40db-8c2e-06377f2013b8",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "a8dd7b93-1f27-49d4-b548-98771da8386e",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "605392b9-3483-4e72-9a85-c78f6a6485c5",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "02fde289-6273-4a08-845e-9e7e0c55e8cb",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "ae33eff7-a12d-437a-87e2-1c361def67da",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "BLOCK_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "ef0cbc55-f36e-40c0-ae63-e1d2e14895c5",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "BLOCK_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "976bc494-c42a-4697-9676-2242ab0bb956",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "BLOCK_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "ca429efa-126e-4ae3-bd5e-1fbdf41952dc",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "d6b11bcf-9256-4fc4-8ce6-31220f0ad4e4",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "584a8ba5-a11f-4aa6-912a-758b92d0277c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "c2188fa6-b2ec-4a9f-b25c-a084333a8c35",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "4accedcf-1ea7-4e3c-b4bc-ff0dcd940928",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "b878a072-ae42-41cf-810f-80b4c07ef057",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "5a554b0b-1e2f-4aaf-84d6-825b78cfc6c9",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "REACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "0b7e76df-1907-4ac1-9b34-954d52de1295",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "UNBLOCK_USER",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "775af89e-37c1-4934-95cb-49f1bdf31a22",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "3c1f93c7-2c75-4888-a009-12569adfe8c7",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPDATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "493a463d-99bc-42be-8da7-e24cfd5c1cee",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DEACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "8b0cc130-beec-465d-b6cd-61df3c29b413",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DELETE_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "1462c4d2-734e-471c-ac3d-8e136d10851c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "00837609-f5e6-4cf6-95f8-821f455a437e",
    "actor_type": "SYSTEM",
    "user_id": null,
    "event_type": "ACTIVITY",
    "action": "EXPIRE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "e0555820-6c18-4f62-a253-7092f51d65c2"
  },
  {
    "id": "c33706d9-0b58-45f1-8b15-6acd6a072d45",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "9463af98-2d2b-4ef1-8188-bcfec1b0a855"
  },
  {
    "id": "b5a931e8-80da-4828-82bf-d9ede975ca22",
    "actor_type": "SYSTEM",
    "user_id": null,
    "event_type": "ACTIVITY",
    "action": "EXPIRE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "9463af98-2d2b-4ef1-8188-bcfec1b0a855"
  },
  {
    "id": "0ab50fad-6a37-49af-99b2-278e705e6cf8",
    "actor_type": "SYSTEM",
    "user_id": null,
    "event_type": "ACTIVITY",
    "action": "EXPIRE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "d73609f1-a28f-4bfa-bb73-9756e1cee9f1"
  },
  {
    "id": "1dfc4d20-4fa3-44e5-9a5a-e96dcd8c8356",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "1649ad34-b951-48db-9f7e-4564000325a6",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "d5747224-f5ab-426a-89f9-8b32e3c0e330",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "3c50229f-222c-418d-9d51-c9f62cc92bb7",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "3cc07695-7323-448b-a5c1-1d99cae74f1c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "92060f8b-4cbc-4641-9fdd-e35b13622990",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "27af6d33-054a-414c-a614-d2450a915086",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "86982777-9feb-48f5-a053-bbda16ceea36",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "8414903a-09ef-4a54-9576-92c1802f7118",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "a06e6595-d3da-4da6-8cdf-2a3d4094ecf9",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPLOAD_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "3b65c90c-c8fd-4209-acc9-4376aefbf31c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "730446ea-5076-48ce-bc35-44ef02fd1be7"
  },
  {
    "id": "105b3e49-bfc0-468e-8366-fb53b168967c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "5abb86b3-5d66-41e4-b241-e6a6ad8a5c93"
  },
  {
    "id": "21409ccd-e7a0-4bfe-b5f1-b924eb525c2d",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "f24c4ba6-9ce7-4d88-b55f-db54dc10f468"
  },
  {
    "id": "48ccddfb-a701-4616-9dc7-d6ef7a186d36",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CANCEL_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "f24c4ba6-9ce7-4d88-b55f-db54dc10f468"
  },
  {
    "id": "c31feee1-3078-48c2-a212-37be035f627c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CANCEL_BOOKING_FAILED",
    "entity_type": "BOOKING",
    "entity_id": "f24c4ba6-9ce7-4d88-b55f-db54dc10f468"
  },
  {
    "id": "ce03131d-7057-4c54-bd99-c64da7e95e00",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "2e3b0d7d-1cdb-451e-adc9-f1dbe6d2778a"
  },
  {
    "id": "c2b1a130-4af3-46de-9720-198378375518",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CONFIRM_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "2e3b0d7d-1cdb-451e-adc9-f1dbe6d2778a"
  },
  {
    "id": "b6ee816b-80f9-4042-ad11-63b408441858",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CONFIRM_BOOKING_FAILED",
    "entity_type": "BOOKING",
    "entity_id": "2e3b0d7d-1cdb-451e-adc9-f1dbe6d2778a"
  },
  {
    "id": "32ac419b-306f-4773-a854-a881071eea9e",
    "actor_type": "USER",
    "user_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c",
    "event_type": "ACTIVITY",
    "action": "REGISTER_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "71735d8c-3b0b-4a03-a900-f04b45530133",
    "actor_type": "USER",
    "user_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "5b35be14-a5b4-4e16-843a-8bfc2531558c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "ce7f1e91-84fc-4668-bfbd-4902b6cfe4fa",
    "actor_type": "SYSTEM",
    "user_id": null,
    "event_type": "SECURITY",
    "action": "LOGIN_FAILED",
    "entity_type": "USER",
    "entity_id": null
  },
  {
    "id": "dd2461dd-b09d-4136-8a2a-8f268ef4e411",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_FAILED",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "afa56117-7028-42b2-8fd6-4074406aba49",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "022aaa37-4f94-4591-a5de-a918e12d363f",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "GRANT_PERMISSION",
    "entity_type": "ROLE",
    "entity_id": "50a3fb33-d0dd-4157-a193-3e0a10d60cc7"
  },
  {
    "id": "3feeb35d-bb56-4d45-b598-cd95882bd2a6",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "REVOKE_PERMISSION",
    "entity_type": "ROLE",
    "entity_id": "50a3fb33-d0dd-4157-a193-3e0a10d60cc7"
  },
  {
    "id": "e93dabc0-4938-4de0-97c2-e226b5dc936a",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPDATE_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "70254d56-1abe-41ec-896a-548ec6eec65f",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_USER",
    "entity_type": "USER",
    "entity_id": "4a7ff4fc-a2cc-4ba8-ba14-94cbd7470f14"
  },
  {
    "id": "88311d87-338b-47c7-bc59-ad5b78d87cd6",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "03c39b04-706c-4cb0-8a57-74107d6d2b20",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "DEACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "4ab93482-34d2-47d9-8e0c-0b814db182d2",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "REACTIVATE_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "3d443653-f976-45d2-b6b4-98cbd2199187",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "BLOCK_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "6987584d-cf6e-4e26-9ac2-da9c12c23428",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "UNBLOCK_USER",
    "entity_type": "USER",
    "entity_id": "8e367f53-fa9d-4b62-8d98-9237e2a5ef8c"
  },
  {
    "id": "b7034a3c-15a1-4bdb-a591-4d7ae1a1be22",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "26d33f3a-7a63-4f3b-9e53-514cc7e94c3a",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "a12b6bd8-6e51-4806-bca1-2431665a433b",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPDATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "3fdfd83d-7af2-144f-19fa-2338287e4bbd",
    "actor_type": "USER",
    "user_id": "",
    "event_type": "FRAUD",
    "action": "CREATE_USER",
    "entity_type": "USERS",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "a377bbdc-2a75-4d69-ab05-a79e854db4ce",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "d990c7a2-489e-4b4c-b98e-fbbb14fa5f85",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DEACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "f19dceff-0c70-4a6c-a5b0-9051723e9e6a",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ACTIVATE_PRODUCT",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "7d9eb9b9-c67d-4d79-a59b-52f54d3f9846",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "UPLOAD_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "ab2ac19c-e8a3-4248-9178-4732e9ffa3a0",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "DELETE_PRODUCT_IMAGE",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "e43be6bb-0add-4285-9de9-ceb51bf8252e",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "b35dac6a-47fe-4a1d-9526-2e00a27af400",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "49063cbf-8135-4843-a2db-71ecc81d1a40",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "ADJUST_STOCK",
    "entity_type": "PRODUCT",
    "entity_id": "f02cfcec-080b-43e7-86ed-c02f7d2ebb59"
  },
  {
    "id": "af03cf60-122c-4dae-bb55-a9f46e46ceb4",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "432f60a3-65ae-4cbe-92a4-63a2b23f92a5"
  },
  {
    "id": "81bfb105-0ae6-46e3-a54c-f68d1829b67a",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CANCEL_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "432f60a3-65ae-4cbe-92a4-63a2b23f92a5"
  },
  {
    "id": "20518309-df5c-45c3-b0e8-8909de2a8e76",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CONFIRM_BOOKING_FAILED",
    "entity_type": "BOOKING",
    "entity_id": "9b9158e9-142a-436f-b341-2a11e9f28a3a"
  },
  {
    "id": "79eefd36-1511-4b46-948b-8e563b99e03b",
    "actor_type": "USER",
    "user_id": "a5308b4e-5927-44dd-a144-7ff1c604ec87",
    "event_type": "ACTIVITY",
    "action": "REGISTER_USER",
    "entity_type": "USER",
    "entity_id": "a5308b4e-5927-44dd-a144-7ff1c604ec87"
  },
  {
    "id": "53a46941-4e6e-42f6-ae64-23ef3a56a133",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "ACTIVITY",
    "action": "CREATE_USER",
    "entity_type": "USER",
    "entity_id": "e4a96f58-8cff-4e6d-8e47-981c832c953e"
  },
  {
    "id": "bbb6d4d2-8ca5-4864-9b01-7e8b5713ffa7",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "23cae032-4ce4-49d3-b56c-2492c2d573ad",
    "actor_type": "USER",
    "user_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "0e37a848-b1e8-4dda-ab86-ef2d00fb7c72"
  },
  {
    "id": "cce18e11-bdff-44dd-bdc4-970071eea484",
    "actor_type": "SYSTEM",
    "user_id": null,
    "event_type": "ACTIVITY",
    "action": "EXPIRE_BOOKING",
    "entity_type": "BOOKING",
    "entity_id": "b33db0ec-f341-44e9-a7ac-4b946dfb95ea"
  },
  {
    "id": "b885eb38-3dd1-435e-87b5-78242dfd1a0c",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_FAILED",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "ce0954a2-a69a-4650-8306-66e02be23224",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
  {
    "id": "088a9d89-84e9-4814-af5a-5be03e34be07",
    "actor_type": "USER",
    "user_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d",
    "event_type": "SECURITY",
    "action": "LOGIN_SUCCESS",
    "entity_type": "USER",
    "entity_id": "cb25ce18-1a58-48db-b728-5fc0bfca575d"
  },
];

export default function AuditTrails() {
  const { hasRole } = useAuth();

  const [search, setSearch] = useState("");
  const [filterEventType, setFilterEventType] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedLog, setSelectedLog] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const itemsPerPage = 5;

  const filteredLogs = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return auditLogs.filter((log) => {
      const matchesSearch =
        !keyword ||
        log.action.toLowerCase().includes(keyword) ||
        log.actor_type.toLowerCase().includes(keyword) ||
        log.event_type.toLowerCase().includes(keyword) ||
        log.entity_type.toLowerCase().includes(keyword) ||
        (log.user_name ?? "")
          .toLowerCase()
          .includes(keyword);

      const matchesEventType =
        filterEventType === "all" ||
        log.event_type === filterEventType;

      return matchesSearch && matchesEventType;
    });
  }, [search, filterEventType]);

  const totalPages = Math.ceil(
    filteredLogs.length / itemsPerPage
  );

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value) => {
    setFilterEventType(value);
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  const handleView = (log) => {
    setSelectedLog(log);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedLog(null);
  };

  return (
    <div className="p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Audit Trail
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Monitor system activities, security events, and suspicious actions.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              handleSearchChange(event.target.value)
            }
            placeholder="Search audit logs..."
            className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#5b4618]"
          />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setIsFilterOpen((current) => !current)
            }
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-[#5b4618] hover:text-[#d9a928] sm:w-auto"
          >
            <SlidersHorizontal size={17} />
            Filter
          </button>

          {isFilterOpen && (
            <div className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-[#292929] bg-[#111113] p-2 shadow-xl">
              <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Event Type
              </p>

              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                All Events
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("ACTIVITY")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Activity
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("SECURITY")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Security
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("FRAUD")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Fraud
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5">
        <AuditTrailTable
          logs={paginatedLogs}
          onView={handleView}
          canViewDetail={hasRole("SUPERADMIN")}
        />
      </div>

      {totalPages > 1 && (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {hasRole("SUPERADMIN") && selectedLog && (
        <Modal
          open={isDetailOpen}
          onClose={handleCloseDetail}
          title="Audit Log Detail"
          description="Detailed information about this audit event."
          maxWidth="max-w-2xl"
        >
          <div className="space-y-4 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Action
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {selectedLog.action}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Event Type
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedLog.event_type}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Actor
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedLog.user_name ?? "SYSTEM"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Actor Type
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedLog.actor_type}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Entity
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedLog.entity_type}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Date
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedLog.date}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Audit Log ID
              </p>

              <div className="mt-1 rounded-lg border border-[#292929] bg-[#111113] px-3 py-2">
                <p className="break-all font-mono text-xs text-slate-400">
                  {selectedLog.id}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Entity ID
              </p>

              <div className="mt-1 rounded-lg border border-[#292929] bg-[#111113] px-3 py-2">
                <p className="break-all font-mono text-xs text-slate-400">
                  {selectedLog.entity_id ?? "-"}
                </p>
              </div>
            </div>
          </div>
        </Modal>
      )}

      { isDetailOpen && (<Modal
        open={isDetailOpen}
        onClose={handleCloseDetail}
        title="Audit Log Detail"
        description="Detailed information about this audit event."
        maxWidth="max-w-4xl"
      >
        <AuditTrailDetail
          log={selectedLog}
          onClose={handleCloseDetail}
        />
      </Modal>
      )}
      
    </div>
  );
}