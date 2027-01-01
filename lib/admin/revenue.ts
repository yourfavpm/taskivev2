/** A dated signature or an active/completed state makes the contract booked. */
export function isBookedContract(status: string, signedAt: string | null | undefined): boolean {
  return status !== 'cancelled' && (Boolean(signedAt) || status === 'active' || status === 'completed');
}

export function paidMilestoneTotal(milestones: Array<{ amount: number | string; status: string }>): number {
  return milestones.filter((milestone) => milestone.status === 'paid')
    .reduce((sum, milestone) => sum + Number(milestone.amount), 0);
}

export function contractIsFullyPaid(contractValue: number | string, milestones: Array<{ amount: number | string; status: string }>): boolean {
  const paid = Math.round(paidMilestoneTotal(milestones) * 100);
  const due = Math.round(Number(contractValue) * 100);
  return due > 0 && paid >= due;
}
