import { z } from 'zod';

export const LIBRARY_LOAN_STATUSES = ['ISSUED', 'RETURNED', 'OVERDUE'] as const;
export type LibraryLoanStatus = (typeof LIBRARY_LOAN_STATUSES)[number];

export const TRANSPORT_VEHICLE_STATUSES = ['ACTIVE', 'MAINTENANCE', 'INACTIVE'] as const;
export type TransportVehicleStatus = (typeof TRANSPORT_VEHICLE_STATUSES)[number];

export const GATE_PASS_STATUSES = ['PENDING', 'APPROVED', 'REJECTED'] as const;
export type GatePassStatus = (typeof GATE_PASS_STATUSES)[number];

export const createLibraryBookSchema = z.object({
  isbn: z.string().trim().min(5).max(30),
  title: z.string().trim().min(2).max(160),
  author: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80).default('General'),
  totalCopies: z.number().int().min(1).max(500),
});
export type CreateLibraryBookDto = z.infer<typeof createLibraryBookSchema>;

export const issueLibraryBookSchema = z.object({
  bookId: z.string().uuid(),
  borrowerUserId: z.string().uuid(),
  borrowerName: z.string().trim().min(2).max(120),
  borrowerRole: z.string().trim().min(2).max(40).default('STUDENT'),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export type IssueLibraryBookDto = z.infer<typeof issueLibraryBookSchema>;

export const returnLibraryBookSchema = z.object({
  finePaisa: z.number().int().min(0).default(0),
  reason: z.string().trim().min(3).max(250).optional(),
});
export type ReturnLibraryBookDto = z.infer<typeof returnLibraryBookSchema>;

export const createTransportVehicleSchema = z.object({
  vehicleCode: z.string().trim().min(2).max(40),
  registrationNo: z.string().trim().min(3).max(40),
  driverName: z.string().trim().min(2).max(120),
  driverPhone: z.string().trim().min(5).max(30),
  seatCapacity: z.number().int().min(4).max(100),
});
export type CreateTransportVehicleDto = z.infer<typeof createTransportVehicleSchema>;

export const createTransportRouteSchema = z.object({
  routeCode: z.string().trim().min(2).max(30),
  name: z.string().trim().min(2).max(120),
  vehicleId: z.string().uuid(),
  stopsJson: z.array(z.string().trim().min(2).max(100)).min(1),
  monthlyFeePaisa: z.number().int().min(0),
});
export type CreateTransportRouteDto = z.infer<typeof createTransportRouteSchema>;

export const assignTransportRiderSchema = z.object({
  routeId: z.string().uuid(),
  userId: z.string().uuid(),
  riderName: z.string().trim().min(2).max(120),
  riderRole: z.enum(['STUDENT', 'STAFF']),
  pickupStop: z.string().trim().min(2).max(100),
});
export type AssignTransportRiderDto = z.infer<typeof assignTransportRiderSchema>;

export const createHostelBuildingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  wardenName: z.string().trim().min(2).max(120),
  genderScope: z.enum(['BOYS', 'GIRLS', 'MIXED']),
});
export type CreateHostelBuildingDto = z.infer<typeof createHostelBuildingSchema>;

export const createHostelRoomSchema = z.object({
  buildingId: z.string().uuid(),
  roomNumber: z.string().trim().min(1).max(20),
  bedCapacity: z.number().int().min(1).max(20),
  monthlyFeePaisa: z.number().int().min(0),
});
export type CreateHostelRoomDto = z.infer<typeof createHostelRoomSchema>;

export const allocateHostelRoomSchema = z.object({
  roomId: z.string().uuid(),
  studentId: z.string().uuid(),
  studentUserId: z.string().uuid(),
  studentName: z.string().trim().min(2).max(120),
});
export type AllocateHostelRoomDto = z.infer<typeof allocateHostelRoomSchema>;

export const createGatePassSchema = z.object({
  studentId: z.string().uuid(),
  leaveWindow: z.string().trim().min(3).max(100),
  reason: z.string().trim().min(5).max(300),
});
export type CreateGatePassDto = z.infer<typeof createGatePassSchema>;

export const reviewGatePassSchema = z.object({
  decision: z.enum(['APPROVED', 'REJECTED']),
  reviewNotes: z.string().trim().min(3).max(250),
});
export type ReviewGatePassDto = z.infer<typeof reviewGatePassSchema>;
