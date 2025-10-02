from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    call_me = models.BooleanField(default=False)
    phone = models.CharField(max_length=30, blank=True)
    call_time = models.CharField(max_length=10, blank=True)
    attachment = models.FileField(upload_to='attachments/', blank=True, null=True)

    def __str__(self):
        return f"{self.name} - {self.email}" 