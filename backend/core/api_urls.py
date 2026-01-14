from django.urls import path, include
from rest_framework.routers import DefaultRouter
from portals.views import PortalViewSet
from clients.views import ClientProfileViewSet
from files.views import SharedFileViewSet
from invoices.views import InvoiceViewSet
from invitations.views import InvitationViewSet
from updates.views import ProjectUpdateViewSet, CommentViewSet

router = DefaultRouter()
router.register(r'portals', PortalViewSet, basename='portal')
router.register(r'clients', ClientProfileViewSet, basename='client')
router.register(r'files', SharedFileViewSet, basename='file')
router.register(r'invoices', InvoiceViewSet, basename='invoice')
router.register(r'invitations', InvitationViewSet, basename='invitation')
router.register(r'updates', ProjectUpdateViewSet, basename='update')
router.register(r'comments', CommentViewSet, basename='comment')

urlpatterns = [
    path('', include(router.urls)),
]
