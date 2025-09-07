// Generouted, changes to this file will be overridden
/* eslint-disable */

import { components, hooks, utils } from "@generouted/react-router/client";

export type Path =
  | `/:lang?`
  | `/:lang?/admin`
  | `/:lang?/admin/users`
  | `/:lang?/admin/users/:id`
  | `/:lang?/admin/users/:id/account`
  | `/:lang?/admin/users/:id/edit`
  | `/:lang?/admin/users/create`
  | `/:lang?/login`
  | `/:lang?/register`;

export type Params = {
  "/:lang?": { lang?: string };
  "/:lang?/admin": { lang?: string };
  "/:lang?/admin/users": { lang?: string };
  "/:lang?/admin/users/:id": { lang?: string; id: string };
  "/:lang?/admin/users/:id/account": { lang?: string; id: string };
  "/:lang?/admin/users/:id/edit": { lang?: string; id: string };
  "/:lang?/admin/users/create": { lang?: string };
  "/:lang?/login": { lang?: string };
  "/:lang?/register": { lang?: string };
};

export type ModalPath = never;

export const { Link, Navigate } = components<Path, Params>();
export const { useModals, useNavigate, useParams } = hooks<
  Path,
  Params,
  ModalPath
>();
export const { redirect } = utils<Path, Params>();
