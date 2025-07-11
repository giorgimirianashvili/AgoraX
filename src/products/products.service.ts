import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { PrismaService } from 'services/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { TPDTO } from './dto/transform-product.dto';
import * as fs from 'fs';
import { response } from 'express';

@Injectable()
export class ProductsService {
  constructor(
    private enc: Encrypt0r,
    private ps: PrismaService,
    private bm: BufferMod,
  ) {}

  /**
   * Creates a new product and associates it with the owner user.
   * - Generates a unique identifier for the product.
   * - Checks if the product already exists and if the owner exists.
   * - Creates the product and updates the owner's product_ids array.
   */
  async create(createProductDto: CreateProductDto) {
    // Generate a unique identifier for the product using name and owner
    const identifier0: string | InternalServerErrorException =
      await this.enc.createSha256(
        this.bm.NormalCombination(
          createProductDto.name,
          createProductDto.owner,
        ),
      );
    if (identifier0 instanceof InternalServerErrorException) {
      return 'Cryptography error';
    }

    // Check if product already exists and if owner exists
    const [res0, res1] = await Promise.all([
      this.ps.product.findMany({ where: { identifier: identifier0 } }),
      this.ps.user.findMany({ where: { identifier: createProductDto.owner } }),
    ]);

    if (res0.length === 0 && res1.length > 0) {
      // Create the new product
      const res2 = await this.ps.product.create({
        data: {
          name: createProductDto.name,
          identifier: identifier0,
          images: createProductDto.images,
          owner: createProductDto.owner,
          price: createProductDto.price,
          description: createProductDto.description,
          stars: 0,
          quantity: createProductDto.quantity,
          createdAt: new Date().toISOString(),
          category: createProductDto.category,
          dimension_x: createProductDto.dimensiton_x,
          dimension_y: createProductDto.dimensiton_y,
          dimension_z: createProductDto.dimensiton_z,
          color: createProductDto.color,
          brand: createProductDto.brand,
          weight: createProductDto.weight,
        },
      });
      // Fetch the user by owner identifier, not product identifier
      const userResult = await this.ps.user.findMany({
        where: { identifier: createProductDto.owner },
      });
      const user = userResult[0];
      if (!user) {
        return 'Owner user not found';
      }
      // Add the new product identifier to the user's product_ids array
      if (Array.isArray(user.product_ids)) {
        const product_ids = user.product_ids;
        product_ids.push(identifier0);
        // Update the user with the new product_ids array
        const res3 = await this.ps.user.update({
          where: { identifier: createProductDto.owner },
          data: {
            product_ids: product_ids,
          },
        });
        return 'All done!';
      }
    }
    return "User doesn't exist or product exists already";
  }

  /**
   * Returns all products in the database.
   */
  async findAll() {
    const res0 = await this.ps.product.findMany();
    const producs: TPDTO[] = [];
    for (let i = 0; i < res0.length; i++) {
      // console.log(res0[i]);
      const findowner = await this.ps.user.findFirst({
        where: { identifier: res0[i].owner },
      });
      if (findowner === null) {
        return 'tf?';
      }
      const prod0: TPDTO = {
        name: res0[i].name,
        description: res0[i].description,
        owner: {
          name: { name: findowner.name, surname: findowner.surname },
          profilepic: findowner.profile_pic,
          identifier: findowner.identifier,
        },
        quantity: res0[i].quantity,
        price: res0[i].price,
        stars: res0[i].stars,
        id: res0[i].id,
        images: res0[i].images,
        identifier: res0[i].identifier,
        createdAt: res0[i].createdAt,
        color: res0[i].color,
        dimensions_x: res0[i].dimension_x,
        dimensions_y: res0[i].dimension_y,
        dimensions_z: res0[i].dimension_z,
        brand: res0[i].brand,
        category: res0[i].category,
      };
      producs.push(prod0);
    }
    let comb0: string = '';

    for (let i = 0; i < producs.length; i++) {
      console.log(producs[i].images.length);
      let images: string = '';

      if (Array.isArray(producs[i].images)) {
        for (let j = 0; j < producs[i].images.length; j++) {
          images += producs[i].images[j];
          console.log(images);
        }
        const component = this.bm.NormalCombination(
          producs[i].createdAt.toISOString(),
          producs[i].description,
          producs[i].id,
          producs[i].identifier,
          producs[i].color,
          producs[i].dimensions_x.toString(),
          producs[i].dimensions_y.toString(),
          producs[i].dimensions_z.toString(),
          producs[i].brand,
          images,
          producs[i].name,
          JSON.stringify(producs[i].owner, null, 2),
          producs[i].price.toString(),
          producs[i].quantity.toString(),
          producs[i].stars.toString(),
        );
        comb0 += component;
      }
      return {
        products: producs,
        token: this.enc.signWithPrivate(
          comb0,
          fs.readFileSync(
            '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
            'utf-8',
          ),
          'base64',
        ),
      };
    }

    // return producs;
  }

  /**
   * Finds a product by its ID and checks if the owner exists.
   * Returns error messages if not found.
   */
  async findOne(id: string) {
    const res0 = await this.ps.product.findFirst({ where: { id: id } });
    if (!res0) {
      return "Product doesn't exist";
    }
    const res1 = await this.ps.user.findFirst({
      where: { identifier: res0.owner },
    });
    if (!res1) {
      return 'User for product no longer exists';
    }

    return {
      name: res0.name,
      description: res0.description,
      owner: {
        name: { name: res1.name, surname: res1.surname },
        profilepic: res1.profile_pic,
      },
      stars: res0.stars,
      price: res0.price,
      createdAt: res0.createdAt,
      quanityt: res0.quantity,
      images: res0.images,
      id: res0.id,
      hash: res0.identifier,
    };
  }

  /**
   * Placeholder for updating a product.
   */
  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  async saveImage(images: Express.Multer.File[]) {}

  /**
   * Placeholder for removing a product.
   */
  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
