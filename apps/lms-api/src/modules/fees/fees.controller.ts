import { Body, Controller, Get, Header, Headers, Param, Patch, Post, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import {
  applyFeeWaiverSchema,
  bulkGenerateInvoicesSchema,
  createFeeReversalSchema,
  createFeeStructureSchema,
  initiateGatewayCheckoutSchema,
  recordCashPaymentSchema,
  reviewBankChallanSchema,
  submitBankChallanSchema,
  type ApplyFeeWaiverDto,
  type BulkGenerateInvoicesDto,
  type CreateFeeReversalDto,
  type CreateFeeStructureDto,
  type InitiateGatewayCheckoutDto,
  type RecordCashPaymentDto,
  type ReviewBankChallanDto,
  type SubmitBankChallanDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { FeesService } from './fees.service';

@Controller('api/v1/fees')
export class FeesController {
  constructor(private readonly feesService: FeesService) {}

  @RequirePermission('fees', 'CREATE')
  @Post('structures')
  async createStructure(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createFeeStructureSchema)) body: CreateFeeStructureDto,
  ) {
    const data = await this.feesService.createFeeStructure(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'CREATE')
  @Post('invoices/bulk-generate')
  async bulkGenerate(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(bulkGenerateInvoicesSchema)) body: BulkGenerateInvoicesDto,
  ) {
    const data = await this.feesService.bulkGenerateInvoices(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'READ')
  @Get('invoices')
  async listInvoices(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.feesService.listInvoices(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'APPROVE')
  @Post('invoices/:id/waivers')
  async applyWaiver(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(applyFeeWaiverSchema)) body: ApplyFeeWaiverDto,
  ) {
    const data = await this.feesService.applyWaiver(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'UPDATE')
  @Post('invoices/:id/cash-payment')
  async recordCash(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(recordCashPaymentSchema)) body: RecordCashPaymentDto,
  ) {
    const data = await this.feesService.recordCashPayment(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'APPROVE')
  @Post('invoices/:id/reversals')
  async createReversal(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(createFeeReversalSchema)) body: CreateFeeReversalDto,
  ) {
    const data = await this.feesService.createReversal(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'CREATE')
  @Post('invoices/:id/checkout')
  async initiateCheckout(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(initiateGatewayCheckoutSchema)) body: InitiateGatewayCheckoutDto,
  ) {
    const data = await this.feesService.initiateGatewayCheckout(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'CREATE')
  @Post('invoices/:id/challan')
  async submitChallan(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(submitBankChallanSchema)) body: SubmitBankChallanDto,
  ) {
    const data = await this.feesService.submitBankChallan(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'APPROVE')
  @Patch('challans/:id/review')
  async reviewChallan(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(reviewBankChallanSchema)) body: ReviewBankChallanDto,
  ) {
    const data = await this.feesService.reviewBankChallan(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('webhooks/:provider')
  async gatewayWebhook(
    @Req() req: LmsRequest,
    @Param('provider') provider: string,
    @Headers('x-gateway-signature') signature: string,
    @Body() body: Record<string, unknown>,
  ) {
    const data = await this.feesService.handleGatewayWebhook(provider, body, signature ?? '');
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'READ')
  @Get('defaulters')
  async defaulters(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.feesService.getDefaultersReport(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('fees', 'READ')
  @Get('invoices/:id/challan-pdf')
  @Header('Content-Type', 'application/pdf')
  async challanPdf(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const pdf = await this.feesService.downloadChallanPdf(user.tenantId, user, id);
    res.setHeader('Content-Disposition', `attachment; filename="challan-${id}.pdf"`);
    res.send(pdf);
  }

  @RequirePermission('fees', 'READ')
  @Get('receipts/:id/pdf')
  @Header('Content-Type', 'application/pdf')
  async receiptPdf(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const pdf = await this.feesService.downloadReceiptPdf(user.tenantId, user, id);
    res.setHeader('Content-Disposition', `attachment; filename="receipt-${id}.pdf"`);
    res.send(pdf);
  }
}
