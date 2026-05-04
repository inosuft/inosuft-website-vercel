import { CSSProperties, ReactNode, MouseEvent } from "react";
import { ButtonType, DisabledType, FlexReverseType, FontWeightType, FormatDateType, IconFamilyType, LoadingType, RefineType, SemanticType, SizeType } from "./types.util"

export interface ISetLoading {
    option: LoadingType;
    type?: string;
}

export interface IUnsetLoading {
    option: LoadingType;
    type?: string;
    message?: string;
}

export interface IModalProps {
    show: boolean,
    header?: boolean,
    title: string,
    flattened?: boolean,
    className?: string,
    size?: SizeType,
    closeModal(e?: any): void
}
export interface IGetStartedModal extends IModalProps { }

export interface ICustomModal {
    show: boolean,
    title: string,
    header?: boolean,
    flattened?: boolean,
    className?: string,
    size?: SizeType,
    child?: ReactNode,
    children: ReactNode,
    hideOnClose?: boolean,
    backdrop?: {
        bgColor?: ''
    }
    closeModal(e?: any): void
}

export interface ICollection {
    data: Array<any>;
    count: number;
    total: number;
    pagination: IPagination;
    loading: boolean;
    refineType?: RefineType;
    message?: string;
    payload?: any;
}

export interface IPagination {
    next: { page: number; limit: number };
    prev: { page: number; limit: number };
}

export interface IDivider {
    show?: boolean,
    bg?: string,
    padding?: {
        enable?: boolean,
        top?: string,
        bottom?: string
    }
}

export interface IBadge {
    type: SemanticType,
    label: string
    display?: 'badge' | 'status',
    className?: string,
    style?: CSSProperties,
    size?: SizeType,
    padding?: { y: number, x: number }
    font?: {
        weight?: FontWeightType,
        size: number
    }
    upper?: boolean
    close?: boolean,
    onClose?(e: any): void
}

export interface INavbar {
    isSticky?: boolean,
    className?: string,
    links: Array<INavLink>
}

export interface IFooter extends INavbar {
    
}

export interface INavLink{
    name: string,
    label: string,
    url: string,
    onClick?(e: MouseEvent<HTMLAnchorElement>): void
}

export interface IFooter {

}

export interface IState {
    code: string,
    name: string,
    subdivision: string
}

export interface ITimezone {
    name: string,
    label: string,
    displayName: string,
    countries: Array<string>,
    utcOffset: string,
    utcOffsetStr: string,
    dstOffset: string,
    dstOffsetStr: string,
    aliasOf: string
}

export interface ICountry {
    name: string
    code2: string,
    code3: string,
    capital: string,
    region: string,
    subregion: string,
    states: Array<IState>,
    slug: string,
    timezones: Array<ITimezone>
    flag: string,
    base64: string,
    currencyCode: string,
    currencyImage: string,
    phoneCode: string

}

export interface IDateToday {
    year: string,
    month: string,
    date: string,
    hour: string,
    minutes: string,
    seconds: string,
    ISO: string,
    dateTime: string | number
}


export interface IHelper {
    scrollTo(id: string): void,
    scrollToTop(): void,
    addClass(id: string, cn: string): void,
    removeClass(id: string, cn: string): void,
    splitQueries(query: any, key: string): any,
    decodeBase64(data: string): { width: string, height: string, image: any },
    isEmpty(data: any, type: 'object' | 'array'): boolean,
    capitalize(val: string): string,
    sort(data: Array<any>): Array<any>,
    days(): Array<{ id: number, name: string, label: string }>
    months(): Array<{ id: number, name: string, label: string }>,
    random(size: number, isAlpha?: boolean): string,
    formatDate(date: any, type: FormatDateType): string,
    isNAN(val: any): boolean,
    reposition(data: Array<any>, from: number, to: number): Array<any>,
    prioritize(data: Array<any>, prio: Array<any>, key?: string): Array<any>
    splitByComma(data: string): Array<string>
    dateToday(date: string | Date): IDateToday,
    roundFloat(val: number): number,
    addElipsis(val: string, size: number): string,
    formatPhone(val: string, code: string): string,
    leadingZero(val: number): string,
    encodeCardNumber(num: string): string,
    monthsOfYear(val: string | number): string,
    readCountries(): Array<any>,
    listCountries(): Array<{ code: string, name: string, phone: string }>
    sortData(data: Array<any>, filter: string): Array<any>,
    attachPhoneCode(code: string, phone: string, include: boolean): string,
    capitalizeWord(value: string): string,
    shrinkWordInString(value: string, ret: number): string,
    truncateText(text: string, max: number): string
    objectToArray(data: Object | any): Array<any>,
    displayBalance(value: number): string,
    parseInputNumber(value: string, type: 'number' | 'decimal'): number,
    toDecimal(value: number, places: number): number
    formatCurrency(currency: string): string,
    currentDate(): Date,
    getCurrentPage(data: IPagination): number;
    getInitials(value: string): string,
    hyphenate(action: 'add' | 'remove', val: string): string,
    daysFromDates(start: string, end: string): number,
    getCountry(code: string): ICountry | null,
    getAvatar(select: string | number): string,
    enumToArray(data: Object, type: 'all' | 'values-only' | 'keys-only'): Array<any>,
    extractor(data: any): any

}


export interface IButton {
    id?: string,
    text: {
        label: string,
        size?: number,
        weight?: FontWeightType,
    },
    type?: ButtonType,
    url?: string,
    semantic?: SemanticType,
    size?: SizeType
    fill?: boolean,
    loading?: boolean,
    disabled?: boolean,
    disabledType?: DisabledType,
    block?: boolean,
    className?: string,
    reverse?: FlexReverseType,
    style?: CSSProperties,
    icon?: {
        enable: boolean,
        className?: string,
        child: ReactNode
    },
    onClick(e: MouseEvent<HTMLAnchorElement>): void
}

export interface IIconButton {
    icon: {
        size?: number,
        className?: string,
        name: string,
        type: IconFamilyType
        child?: ReactNode
    },
    label?: {
        text: string,
        className?: string,
        size?: number,
        weight?: FontWeightType,
    }
    initBg?: boolean,
    active?: boolean,
    url?: string,
    size?: string,
    className?: string,
    radius?: string,
    onClick(e?: any): void
}

export interface ISVGIcon {
    name: 'check' | 'x' | 'cancel',
    size?: number,
    position?: 'absolute' | 'relative',
    width?: string,
    height?: string,
    className?: string,
    style?: CSSProperties,
    stroke?: number
    onClick?(e: MouseEvent<HTMLAnchorElement>): void
}

export interface IICon {
    type: IconFamilyType,
    name: string,
    size?: number,
    position?: 'absolute' | 'relative',
    clickable?: boolean,
    url?: string,
    height?: number,
    className?: string,
    style?: CSSProperties
    onClick?(e: MouseEvent<HTMLAnchorElement>): void
}


export interface IAppContext {
    items: Array<any>;
    loading: boolean;
    loader: boolean;
    setItems(data: Array<any>): void;
    setCollection(type: string, data: ICollection): void;
    setResource(type: string, data: any): void;
    setLoading(data: ISetLoading): Promise<void>;
    unsetLoading(data: IUnsetLoading): Promise<void>;
}