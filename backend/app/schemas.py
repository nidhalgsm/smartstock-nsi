import re
from typing import Literal, Optional
from pydantic import BaseModel, field_validator, model_validator
from .payload import norm_model, saj_of


def luhn_ok(s: str) -> bool:
    total = 0
    for i, ch in enumerate(reversed(s)):
        d = int(ch)
        if i % 2 == 1:
            d = d * 2 - 9 if d * 2 > 9 else d * 2
        total += d
    return total % 10 == 0


class DeviceIn(BaseModel):
    category: Literal["tunisien", "parallele"]
    imei1: Optional[str] = None
    imei2: Optional[str] = None
    serial_number: Optional[str] = None
    model: Optional[str] = None
    supplier_name: Optional[str] = None
    purchase_price: Optional[float] = None
    expected_sale_price: Optional[float] = None
    notes: Optional[str] = None
    sajalni_status: Optional[Literal["autorise", "non_autorise", "bloque"]] = None
    color: Optional[str] = None
    ram: Optional[Literal[2, 3, 4, 6, 8, 12, 16]] = None
    rom: Optional[Literal[32, 64, 128, 256, 512]] = None
    owner_name: Optional[str] = None
    is_repair: bool = False
    brand: Optional[str] = None           # Samsung, Xiaomi... (list on the Marques page); guessed from the model if empty
    supplier_phone: Optional[str] = None  # phone number of the supplier

    @field_validator("imei1", "imei2", "serial_number", "model", "supplier_name", "notes", "sajalni_status",
                     "color", "owner_name", "brand", "supplier_phone", mode="before")
    @classmethod
    def blank_to_none(cls, v):
        return None if v is None else (str(v).strip() or None)

    @field_validator("model")
    @classmethod
    def model_tidy(cls, v):
        return norm_model(v)

    @field_validator("brand")
    @classmethod
    def brand_tidy(cls, v):
        if v is not None and not re.fullmatch(r"[\w .&'+-]{1,40}", v):
            raise ValueError("Brand: letters, digits, spaces and . & ' + - only (max 40)")
        return v

    @field_validator("supplier_phone")
    @classmethod
    def phone_tidy(cls, v):
        if v is not None and not re.fullmatch(r"[0-9+ ()./-]{4,30}", v):
            raise ValueError("Supplier phone: digits, spaces and + ( ) . / - only")
        return v

    @field_validator("sajalni_status")
    @classmethod
    def saj_tidy(cls, v):
        return saj_of(v)

    @field_validator("imei1", "imei2")
    @classmethod
    def imei_format(cls, v):  # TEXT, so leading zeros are kept
        if v is not None and (not re.fullmatch(r"\d{15}", v) or not luhn_ok(v)):
            raise ValueError("IMEI must be 15 digits with a valid check digit")
        return v

    @field_validator("serial_number")
    @classmethod
    def serial_format(cls, v):  # also keeps the value safe inside database filters
        if v is not None and not re.fullmatch(r"[A-Za-z0-9._-]{1,40}", v):
            raise ValueError("Serial Number: letters, digits and . _ - only (max 40)")
        return v

    @model_validator(mode="after")
    def need_identifier(self):
        if not self.is_repair and not self.imei1 and not self.serial_number:
            raise ValueError("Provide at least an IMEI 1 or a Serial Number")
        return self


class SaleIn(BaseModel):
    device_id: str
    sale_price: Optional[float] = None
    seller_name: Optional[str] = None
    client_name: Optional[str] = None
    notes: Optional[str] = None
    customer_id: Optional[str] = None
