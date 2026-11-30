from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import get_current_user, require_permission
from app.models.users import User
from app.schemas.dashboard_customer import DashboardCustomerResponse
from app.services.dashboard_customer_service import customer_dashboard

router = APIRouter(
    prefix="/dashboard/customer",
    tags=["Customer Dashboard"],
)

DB_SESSION_DEPENDENCY = Depends(get_db)
GET_USER = Depends(get_current_user)

@router.get(
    "",
    response_model=DashboardCustomerResponse,
    dependencies=[Depends(require_permission("dashboard.customer"))],
)
async def get_customer_dashboard(
    db: AsyncSession = DB_SESSION_DEPENDENCY,
    current_user: User = GET_USER,
):
    return await customer_dashboard.get_dashboard(
        db=db,
        user_id=current_user.id,
    )