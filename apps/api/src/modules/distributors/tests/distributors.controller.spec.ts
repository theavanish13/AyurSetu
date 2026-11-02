import { Test, TestingModule } from '@nestjs/testing';
import { DistributorsController } from '../distributors.controller';
import { DistributorsService } from '../distributors.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

describe('DistributorsController', () => {
  let controller: DistributorsController;
  const service = { catalogue: jest.fn(), createEnquiry: jest.fn(), listEnquiries: jest.fn(), updateEnquiry: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DistributorsController],
      providers: [{ provide: DistributorsService, useValue: service }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<DistributorsController>(DistributorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates enquiry submission to the service', async () => {
    service.createEnquiry.mockResolvedValue({ success: true, referenceNumber: 'AS-WQ-2026-1234' });
    const dto = { businessName: 'X', contactPerson: 'Y', mobile: '9876543210', items: [] } as never;
    await expect(controller.createEnquiry(dto)).resolves.toMatchObject({ referenceNumber: 'AS-WQ-2026-1234' });
    expect(service.createEnquiry).toHaveBeenCalledWith(dto);
  });
});
