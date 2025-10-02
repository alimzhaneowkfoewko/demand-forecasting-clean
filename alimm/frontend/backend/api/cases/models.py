from django.db import models

class CaseStudy(models.Model):
    INDUSTRY_CHOICES = [
        ('retail', 'Retail'),
        ('manufacturing', 'Manufacturing'),
        ('ecommerce', 'E-commerce'),
        ('logistics', 'Logistics'),
        ('other', 'Other'),
    ]

    title = models.CharField(max_length=255)
    industry = models.CharField(max_length=20, choices=INDUSTRY_CHOICES)
    company = models.CharField(max_length=255)
    problem = models.TextField()
    solution = models.TextField()
    results = models.TextField()
    image = models.ImageField(upload_to='cases/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.company} - {self.title}" 