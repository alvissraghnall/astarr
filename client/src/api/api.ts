/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface UserLoginPayload {
  /** Username to log in with */
  username: string;
  /** Password to log in with */
  password: string;
}

export interface UserDTO {
  /** User ID */
  id: string;
  /**
   * Username
   * @minLength 3
   */
  username: string;
  /** User email */
  email: string;
  /**
   * Password
   * @minLength 8
   */
  password: string;
  /** User role */
  role: "user" | "admin";
  /**
   * Creation date
   * @format date-time
   */
  createdAt: string;
  /**
   * Last update date
   * @format date-time
   */
  updatedAt: string;
}

export interface UserWithoutPassword {
  /** User ID */
  id: string;
  /**
   * Username
   * @minLength 3
   */
  username: string;
  /** User email */
  email: string;
  /**
   * Password
   * @minLength 8
   */
  password: string;
  /** User role */
  role: "user" | "admin";
  /**
   * Creation date
   * @format date-time
   */
  createdAt: string;
  /**
   * Last update date
   * @format date-time
   */
  updatedAt: string;
}

export interface ProductDTO {
  /** Product ID */
  id: string;
  /** Product title */
  title: string;
  /** Product description */
  desc: string;
  /** Product image URL */
  image: string;
  /** Product category */
  category: string;
  /** Available sizes */
  sizes: string[];
  /** Available colors */
  colors: string[];
  /** Product price */
  price: number;
  /** Product rating */
  rating: number;
  /** Discount percentage */
  discountPercentage: number;
  /** Is discount active */
  discountIsActive: boolean;
  /** Is product in stock */
  inStock: boolean;
  /**
   * Creation date
   * @format date-time
   */
  createdAt: string;
  /**
   * Last update date
   * @format date-time
   */
  updatedAt: string;
}

export interface CartObjectDTO {
  /** Product details */
  product: ProductDTO;
  /** Quantity in cart */
  quantity: number;
}

export interface CartDTO {
  id: string;
  userId: string;
  /** Items in the cart */
  products: CartObjectDTO[];
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CartObjectRequestDTO {
  /** ID of the product */
  productId: string;
  /**
   * Quantity of the product in the cart
   * @min 1
   */
  quantity: number;
}

export interface OrderDTO {
  products: CartObjectDTO[];
  userId: string;
  amount: number;
  address: string;
  status: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CreateFavouriteDto {
  /** ID of the product to favourite */
  productId: string;
}

export type UpdateFavouriteDto = object;

export interface CreateReviewDto {
  /** ID of the product being reviewed */
  productId: string;
  /**
   * Review rating (1-5)
   * @min 1
   * @max 5
   */
  rating: number;
  /** Review comment */
  comment: string;
}

export type UpdateReviewDto = object;

export interface CreatePaymentDto {
  /** Stripe token ID */
  tokenId: string;
  /** Payment amount in cents */
  amount: number;
  /** Payment currency */
  currency?: string;
}

export type UpdateStripeDto = object;

import type {
  AxiosInstance,
  AxiosRequestConfig,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<T> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance
      .request({
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type ? { "Content-Type": type } : {}),
        },
        params: query,
        responseType: responseFormat,
        data: body,
        url: path,
      })
      .then((response) => response.data);
  };
}

/**
 * @title ecommerce API
 * @version 1.0
 * @contact
 *
 * eCommerce API Schema, as built with NestJS & Mongoose.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * No description
     *
     * @name AppControllerGetHello
     * @request GET:/api/v1
     */
    appControllerGetHello: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name AuthControllerLogin
     * @request POST:/api/v1/auth/login
     */
    authControllerLogin: (data: UserLoginPayload, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name AuthControllerCreate
     * @request POST:/api/v1/auth/create
     */
    authControllerCreate: (data: UserDTO, params: RequestParams = {}) =>
      this.request<UserWithoutPassword, any>({
        path: `/api/v1/auth/create`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name AuthControllerWhoAmI
     * @request GET:/api/v1/auth/whoami
     */
    authControllerWhoAmI: (params: RequestParams = {}) =>
      this.request<UserDTO, void>({
        path: `/api/v1/auth/whoami`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name AuthControllerLogout
     * @request POST:/api/v1/auth/logout
     */
    authControllerLogout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/auth/logout`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerCreateCart
     * @request POST:/api/v1/cart
     */
    cartControllerCreateCart: (data: CartDTO, params: RequestParams = {}) =>
      this.request<CartDTO, any>({
        path: `/api/v1/cart`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerGetCarts
     * @request GET:/api/v1/cart
     */
    cartControllerGetCarts: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/cart`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerGetCartForUser
     * @request GET:/api/v1/cart/user
     */
    cartControllerGetCartForUser: (params: RequestParams = {}) =>
      this.request<CartDTO, any>({
        path: `/api/v1/cart/user`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerDeleteCart
     * @request DELETE:/api/v1/cart/user
     */
    cartControllerDeleteCart: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/cart/user`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerUpdateCart
     * @request PUT:/api/v1/cart/{cartId}
     */
    cartControllerUpdateCart: (cartId: string, params: RequestParams = {}) =>
      this.request<CartDTO, any>({
        path: `/api/v1/cart/${cartId}`,
        method: "PUT",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerAddProductToCart
     * @request POST:/api/v1/cart/add-item
     */
    cartControllerAddProductToCart: (
      data: CartObjectRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<CartDTO, any>({
        path: `/api/v1/cart/add-item`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name CartControllerRemoveProductFromCart
     * @request PUT:/api/v1/cart/remove-item/{productId}
     */
    cartControllerRemoveProductFromCart: (
      productId: string,
      query: {
        quantity: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/cart/remove-item/${productId}`,
        method: "PUT",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerCreateProduct
     * @request POST:/api/v1/product
     */
    productControllerCreateProduct: (
      data: ProductDTO,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/product`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerGetProducts
     * @request GET:/api/v1/product
     */
    productControllerGetProducts: (
      query: {
        new: boolean;
        category: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ProductDTO[], any>({
        path: `/api/v1/product`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerGetProduct
     * @request GET:/api/v1/product/{id}
     */
    productControllerGetProduct: (id: string, params: RequestParams = {}) =>
      this.request<ProductDTO, any>({
        path: `/api/v1/product/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerReplaceProduct
     * @request PUT:/api/v1/product/{id}
     */
    productControllerReplaceProduct: (
      id: string,
      data: ProductDTO,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/product/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerUpdateProduct
     * @request PATCH:/api/v1/product/{id}
     */
    productControllerUpdateProduct: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/product/${id}`,
        method: "PATCH",
        ...params,
      }),

    /**
     * No description
     *
     * @name ProductControllerDeleteProduct
     * @request DELETE:/api/v1/product/{id}
     */
    productControllerDeleteProduct: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/product/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name UserControllerGetUserByUsername
     * @request GET:/api/v1/user/username
     */
    userControllerGetUserByUsername: (
      query: {
        username: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/user/username`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @name UserControllerUpdateUser
     * @request PUT:/api/v1/user/{id}
     */
    userControllerUpdateUser: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user/${id}`,
        method: "PUT",
        ...params,
      }),

    /**
     * No description
     *
     * @name UserControllerDeleteUser
     * @request DELETE:/api/v1/user/{id}
     */
    userControllerDeleteUser: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name UserControllerGetUserById
     * @request GET:/api/v1/user/{id}
     */
    userControllerGetUserById: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name UserControllerGetAllUsers
     * @request GET:/api/v1/user
     */
    userControllerGetAllUsers: (
      query: {
        size: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/user`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @name UserStatsControllerGetUserStats
     * @request GET:/api/v1/user-stats
     */
    userStatsControllerGetUserStats: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/user-stats`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerCreateOrder
     * @request POST:/api/v1/order
     */
    orderControllerCreateOrder: (data: OrderDTO, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerGetOrders
     * @request GET:/api/v1/order
     */
    orderControllerGetOrders: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerUpdateOrder
     * @request PUT:/api/v1/order/{id}
     */
    orderControllerUpdateOrder: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order/${id}`,
        method: "PUT",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerDeleteOrder
     * @request DELETE:/api/v1/order/{id}
     */
    orderControllerDeleteOrder: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerGetOrder
     * @request GET:/api/v1/order/{id}
     */
    orderControllerGetOrder: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerGetOrdersForUserByAdmin
     * @request GET:/api/v1/order/user/{userId}
     */
    orderControllerGetOrdersForUserByAdmin: (
      userId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/order/user/${userId}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderControllerGetOrdersForUser
     * @request GET:/api/v1/order/user
     */
    orderControllerGetOrdersForUser: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order/user`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name OrderStatsControllerGetUserStats
     * @request GET:/api/v1/order-stats
     */
    orderStatsControllerGetUserStats: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/order-stats`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name FavouriteControllerCreate
     * @request POST:/api/v1/favourite
     */
    favouriteControllerCreate: (
      data: CreateFavouriteDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/favourite`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name FavouriteControllerFindAll
     * @request GET:/api/v1/favourite
     */
    favouriteControllerFindAll: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/favourite`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name FavouriteControllerFindOne
     * @request GET:/api/v1/favourite/{id}
     */
    favouriteControllerFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/favourite/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name FavouriteControllerUpdate
     * @request PATCH:/api/v1/favourite/{id}
     */
    favouriteControllerUpdate: (
      id: string,
      data: UpdateFavouriteDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/favourite/${id}`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name FavouriteControllerRemove
     * @request DELETE:/api/v1/favourite/{id}
     */
    favouriteControllerRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/favourite/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name ReviewControllerCreate
     * @request POST:/api/v1/review
     */
    reviewControllerCreate: (
      data: CreateReviewDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/review`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name ReviewControllerFindAll
     * @request GET:/api/v1/review
     */
    reviewControllerFindAll: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/review`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name ReviewControllerFindOne
     * @request GET:/api/v1/review/{id}
     */
    reviewControllerFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/review/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name ReviewControllerUpdate
     * @request PATCH:/api/v1/review/{id}
     */
    reviewControllerUpdate: (
      id: string,
      data: UpdateReviewDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/review/${id}`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name ReviewControllerRemove
     * @request DELETE:/api/v1/review/{id}
     */
    reviewControllerRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/review/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @name StripeControllerCreate
     * @request POST:/api/v1/stripe/payment
     */
    stripeControllerCreate: (
      data: CreatePaymentDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/stripe/payment`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name StripeControllerFindAll
     * @request GET:/api/v1/stripe
     */
    stripeControllerFindAll: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/stripe`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name StripeControllerFindOne
     * @request GET:/api/v1/stripe/{id}
     */
    stripeControllerFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/stripe/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @name StripeControllerUpdate
     * @request PATCH:/api/v1/stripe/{id}
     */
    stripeControllerUpdate: (
      id: string,
      data: UpdateStripeDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/v1/stripe/${id}`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name StripeControllerRemove
     * @request DELETE:/api/v1/stripe/{id}
     */
    stripeControllerRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/stripe/${id}`,
        method: "DELETE",
        ...params,
      }),
  };
}
